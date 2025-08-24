import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";
import {
  S3Client,
  PutObjectCommand,
  GetObjectCommand,
} from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";
import { ulid } from "ulid";
import sharp from "sharp";

export const config = {
  api: {
    bodyParser: false,
  },
};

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
      },
    );
  }

  try {
    const formData = await req.formData();
    const file = formData.get("file") as File | null;

    if (!file)
      return NextResponse.json({ error: "No file uploaded" }, { status: 400 });

    const allowedTypes = ["image/jpeg", "image/png", "image/gif", "image/webp"];
    if (!allowedTypes.includes(file.type)) {
      return NextResponse.json({ error: "Invalid file type" }, { status: 400 });
    }

    // Check file size (5MB limit)
    if (file.size > 5 * 1024 * 1024) {
      return NextResponse.json(
        { error: "File size too large. Maximum 5MB allowed." },
        { status: 400 },
      );
    }

    const s3 = new S3Client({
      region: process.env.HETZNER_REGION ?? "eu-central",
      endpoint: process.env.HETZNER_ENDPOINT,
      credentials: {
        accessKeyId: process.env.HETZNER_ACCESS_KEY_ID!,
        secretAccessKey: process.env.HETZNER_SECRET_ACCESS_KEY!,
      },
      forcePathStyle: true,
    });

    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    // WebP 변환
    // const webpBuffer = await sharp(buffer)
    //   .webp({ quality: 80 })
    //   .toBuffer();

    // 썸네일 생성 (150x150)
    const thumbnailBuffer = await sharp(buffer)
      .resize(400, 400, { fit: "cover" })
      .webp({ quality: 70 })
      .toBuffer();

    const baseKey = ulid();
    const thumbnailKey = `blog/${baseKey}.webp`;
    // 썸네일 업로드
    await s3.send(
      new PutObjectCommand({
        Bucket: process.env.HETZNER_BUCKET_NAME!,
        Key: thumbnailKey,
        Body: thumbnailBuffer,
        ContentType: "image/webp",
      }),
    );

    // 썸네일 Signed URL 생성 (1시간 유효)
    const thumbCommand = new GetObjectCommand({
      Bucket: process.env.HETZNER_BUCKET_NAME!,
      Key: thumbnailKey,
    });
    const thumbSignedUrl = await getSignedUrl(s3, thumbCommand, {
      expiresIn: 3600,
    });

    return NextResponse.json(
      {
        imageUrl: thumbSignedUrl,
        success: true,
      },
      {
        headers: {
          "Access-Control-Allow-Origin": "*",
        },
      },
    );
  } catch (err) {
    console.error("Upload error:", err);
    return NextResponse.json(
      {
        error: "Upload failed",
        details: err instanceof Error ? err.message : "Unknown error",
      },
      { status: 500 },
    );
  }
}
