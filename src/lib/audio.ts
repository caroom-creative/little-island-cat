import { clipFile } from "@/data/clips";

export function publicBasePath() {
  return process.env.BASE_PATH ?? "";
}

export function clipUrl(clipId: string) {
  return `${publicBasePath()}/audio/${encodeURIComponent(clipFile(clipId))}`;
}
