"use client";

import { useCallback, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Circle, Square } from "lucide-react";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

export default function AudioUploader() {
  const router = useRouter();
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const [isRecording, setIsRecording] = useState(false);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const chunksRef = useRef<Blob[]>([]);

  const startRecording = useCallback(async () => {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    const recorder = new MediaRecorder(stream);
    mediaRecorderRef.current = recorder;
    chunksRef.current = [];
    recorder.ondataavailable = (e) => {
      if (e.data.size > 0) chunksRef.current.push(e.data);
    };
    recorder.onstop = () => {
      const blob = new Blob(chunksRef.current, { type: "audio/webm" });
      const url = URL.createObjectURL(blob);
      setAudioUrl(url);
    };
    recorder.start();
    setIsRecording(true);
  }, []);

  const stopRecording = useCallback(() => {
    mediaRecorderRef.current?.stop();
    setIsRecording(false);
  }, []);

  const uploadAudio = useCallback(async () => {
    if (!audioUrl) return;
    const resp = await fetch(audioUrl);
    const blob = await resp.blob();
    const file = new File([blob], "recording.webm", { type: "audio/webm" });
    const form = new FormData();
    form.append("fileName", file);
    const res = await fetch("/api/post/upload/audio", { method: "POST", body: form });
    const json = await res.json() as { success?: boolean; error?: string; audioUrl?: string; key?: string };
    console.log("Audio uploaded", json);
    if (json.success) {
      setAudioUrl(json.audioUrl ?? null);
      router.push(`/profile`);
    }
    else {
      toast.error(json.error ?? "Failed to upload audio");
    }
  }, [audioUrl]);

  const handleFile = useCallback(async (file: File) => {
    const form = new FormData();
    form.append("fileName", file);
    const res = await fetch("/api/post/upload", { method: "POST", body: form });
    const json = await res.json() as { success?: boolean; error?: string; imageUrl?: string; key?: string };
    console.log("Audio file uploaded", json);
  }, []);

  return (
    <div className="space-y-3">
      <div className="flex gap-2">
        {!isRecording ? (
          <Button onClick={startRecording}>
            <Circle className="w-4 h-4" />
            Start Recording
          </Button>
        ) : (
            <Button variant="destructive" onClick={stopRecording}>
              <Square className="w-4 h-4" /> Stop Recording
            </Button>
        )}
        <label>
          <input type="file" accept="audio/*" className="hidden" onChange={(e) => {
            const file = e.target.files?.[0];
            if (file) void handleFile(file);
            e.currentTarget.value = "";
          }} />
          <Button type="button" variant="secondary">Upload Audio</Button>
        </label>
        {audioUrl && (
          <Button type="button" onClick={uploadAudio}>Upload Recording</Button>
        )}
      </div>
      {audioUrl && (
        <audio controls src={audioUrl} className="w-full" />
      )}
    </div>
  );
}
