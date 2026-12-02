import { NextResponse } from "next/server";
import { promises as fs } from "node:fs";
import path from "node:path";

export async function GET() {
  try {
    const dir = path.join(process.cwd(), "public", "images");
    const files = await fs.readdir(dir);
    const images = files
      .filter((f) => /\.(svg|png|jpg|jpeg|webp|gif)$/i.test(f))
      .map((f) => `/images/${f}`);
    const audioDir = path.join(process.cwd(), "public", "audio");
    let audio: string[] = [];
    try {
      const afiles = await fs.readdir(audioDir);
      audio = afiles
        .filter((f) => /\.(mp3|wav|ogg|m4a)$/i.test(f))
        .map((f) => `/audio/${f}`);
    } catch {
      audio = [];
    }
    return NextResponse.json({ images, audio });
  } catch {
    return NextResponse.json({ images: [], audio: [] });
  }
}

export async function POST(request: Request) {
  try {
    const form = await request.formData();
    const file = form.get("file") as File | null;
    const kind = (form.get("kind") as string) || "images";
    if (!file) {
      return NextResponse.json({ error: "No file sent" }, { status: 400 });
    }
    const safe = file.name.replace(/[^a-zA-Z0-9._-]/g, "-").slice(0, 80) || "upload";
    const folder = kind === "audio" ? "audio" : "images";
    const dir = path.join(process.cwd(), "public", folder);
    await fs.mkdir(dir, { recursive: true });
    const target = path.join(dir, `${Date.now()}-${safe}`);
    const buf = Buffer.from(await file.arrayBuffer());
    if (buf.length > 8 * 1024 * 1024) {
      return NextResponse.json({ error: "File too large, max 8MB" }, { status: 400 });
    }
    await fs.writeFile(target, buf);
    const url = `/${folder}/${path.basename(target)}`;
    return NextResponse.json({ url }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Upload failed" }, { status: 500 });
  }
}
