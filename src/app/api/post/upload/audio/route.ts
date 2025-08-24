import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";
import { S3Client, PutObjectCommand, GetObjectCommand } from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";
import { ulid } from "ulid";
import sharp from "sharp";

export const config = {
  api: {
    bodyParser: false,
  },
};



const ALLOWED_IMAGE_MIME_TYPES = ["image/jpeg", "image/png", "image/gif", "image/webp"] as const;
const ALLOWED_AUDIO_MIME_TYPES = ["audio/mpeg", "audio/mp3", "audio/wav", "audio/webm", "audio/ogg"] as const;
const MAX_IMAGE_BYTES = 5 * 1024 * 1024;
const MAX_AUDIO_BYTES = 20 * 1024 * 1024;

function corsJson(body: unknown, init?: { status?: number }) {
  return NextResponse.json(body, {
    status: init?.status ?? 200,
    headers: { "Access-Control-Allow-Origin": "*" },
  });
}

function createS3Client() {
  return new S3Client({
    region: process.env.HETZNER_REGION ?? "eu-central",
    endpoint: process.env.HETZNER_ENDPOINT,
    credentials: {
      accessKeyId: process.env.HETZNER_ACCESS_KEY_ID!,
      secretAccessKey: process.env.HETZNER_SECRET_ACCESS_KEY!,
    },
    forcePathStyle: true,
  });
}

async function getSignedObjectUrl(s3: S3Client, bucket: string, key: string) {
  const getCmd = new GetObjectCommand({ Bucket: bucket, Key: key });
  return getSignedUrl(s3, getCmd, { expiresIn: 3600 });
}

async function processAndUploadImage(params: {
  s3: S3Client;
  bucket: string;
  baseKey: string;
  buffer: Buffer;
}) {
  const { s3, bucket, baseKey, buffer } = params;
  const processed = await sharp(buffer)
    .resize(400, 400, { fit: "cover" })
    .webp({ quality: 70 })
    .toBuffer();

  const imageKey = `posts/${baseKey}.webp`;
  await s3.send(
    new PutObjectCommand({ Bucket: bucket, Key: imageKey, Body: processed, ContentType: "image/webp" })
  );
  const imageUrl = await getSignedObjectUrl(s3, bucket, imageKey);
  return { imageUrl, key: imageKey };
}

async function uploadAudio(params: {
  s3: S3Client;
  bucket: string;
  baseKey: string;
  buffer: Buffer;
  contentType: string;
}) {
  const { s3, bucket, baseKey, buffer, contentType } = params;
  const audioExtByMime: Record<string, string> = {
    "audio/mpeg": ".mp3",
    "audio/mp3": ".mp3",
    "audio/wav": ".wav",
    "audio/webm": ".webm",
    "audio/ogg": ".ogg",
  };
  const ext = audioExtByMime[contentType] ?? "";
  const audioKey = `audio/${baseKey}${ext}`;
  await s3.send(
    new PutObjectCommand({ Bucket: bucket, Key: audioKey, Body: buffer, ContentType: contentType })
  );
  const audioUrl = await getSignedObjectUrl(s3, bucket, audioKey);
  return { audioUrl, key: audioKey };
}

export async function POST(req: NextRequest) {
  if (req.method === "OPTIONS") {
    return NextResponse.json(
      {},
      {
        status: 204,
        headers: {
          "Access-Control-Allow-Origin": "*",
          "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
          "Access-Control-Allow-Headers": "Content-Type",
        },
      }
    );
  }

  try {
    const formData = await req.formData();
    const file = (formData.get("file") ?? formData.get("fileName")) as File | null;
    if (!file) return corsJson({ error: "No file uploaded" }, { status: 400 });

    const isImage = ALLOWED_IMAGE_MIME_TYPES.includes(file.type as typeof ALLOWED_IMAGE_MIME_TYPES[number]);
    const isAudio = ALLOWED_AUDIO_MIME_TYPES.includes(file.type as typeof ALLOWED_AUDIO_MIME_TYPES[number]);
    if (!isImage && !isAudio) return corsJson({ error: "Invalid file type" }, { status: 400 });

    if ((isImage && file.size > MAX_IMAGE_BYTES) || (isAudio && file.size > MAX_AUDIO_BYTES)) {
      return corsJson(
        { error: isImage ? "Image too large (max 5MB)" : "Audio too large (max 20MB)" },
        { status: 400 }
      );
    }

    const s3 = createS3Client();
    const bucket = process.env.HETZNER_BUCKET_NAME ?? "";
    const buffer = Buffer.from(await file.arrayBuffer());
    const baseKey = ulid();

    if (isImage) {
      const { imageUrl, key } = await processAndUploadImage({ s3, bucket, baseKey, buffer });
      return corsJson({ imageUrl, key, success: true });
    }

    const { audioUrl, key } = await uploadAudio({ s3, bucket, baseKey, buffer, contentType: file.type });
    return corsJson({ audioUrl, key, success: true });
  } catch (err) {
    console.error("Upload error:", err);
    return NextResponse.json(
      { error: "Upload failed", details: err instanceof Error ? err.message : "Unknown error" },
      { status: 500 }
    );
  }
}
