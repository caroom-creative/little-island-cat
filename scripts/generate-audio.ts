import { spawn } from "node:child_process";
import { mkdir, writeFile, access } from "node:fs/promises";
import path from "node:path";
import { allClips, clipFile } from "../src/data/clips";

const VOICE = "zh-HK-HiuGaaiNeural";
const OUT = path.resolve("public/audio");

function sleep(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function run(cmd: string, args: string[]) {
  return new Promise<void>((resolve, reject) => {
    const child = spawn(cmd, args, { stdio: ["ignore", "pipe", "pipe"] });
    let err = "";
    child.stderr.on("data", (d) => {
      err += d.toString();
    });
    child.on("close", (code) => {
      if (code === 0) resolve();
      else reject(new Error(err || `${cmd} exited ${code}`));
    });
  });
}

async function synth(text: string, dest: string) {
  let last: Error | null = null;
  for (let attempt = 0; attempt < 5; attempt++) {
    try {
      await run("python3", ["-m", "edge_tts", "--voice", VOICE, "--text", text, "--write-media", dest]);
      return;
    } catch (err) {
      last = err as Error;
      await sleep(1500 * (attempt + 1));
    }
  }
  throw last;
}

async function exists(file: string) {
  try {
    await access(file);
    return true;
  } catch {
    return false;
  }
}

async function pool<T>(items: T[], limit: number, worker: (item: T) => Promise<void>) {
  const pending = [...items];
  await Promise.all(
    Array.from({ length: limit }, async () => {
      while (pending.length) {
        const item = pending.shift();
        if (item) await worker(item);
      }
    }),
  );
}

async function main() {
  const clips = allClips();
  await mkdir(OUT, { recursive: true });
  await writeFile(path.join(OUT, "clips.json"), JSON.stringify(clips, null, 2));

  let done = 0;
  await pool(clips, 1, async (clip) => {
    const file = path.join(OUT, clipFile(clip.id));
    if (!(await exists(file))) {
      await synth(clip.text, file);
      await sleep(200);
    }
    done += 1;
    if (done % 20 === 0) console.log(`audio ${done}/${clips.length}`);
  });
  console.log(`audio ${done}/${clips.length} ready`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
