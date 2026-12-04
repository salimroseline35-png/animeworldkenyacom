import type { Post } from "@/lib/posts";

export function readPostMedia(file: File): Promise<{ media: string; mediaType: Post["mediaType"] }> {
  const mediaType = file.type.startsWith("image/") ? "image" : file.type.startsWith("video/") ? "video" : "";
  if (!mediaType) return Promise.reject(new Error("Choose an image or video file."));
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result !== "string") return reject(new Error("This file could not be read."));
      resolve({ media: reader.result, mediaType });
    };
    reader.onerror = () => reject(new Error("This file could not be read. Please try again."));
    reader.readAsDataURL(file);
  });
}