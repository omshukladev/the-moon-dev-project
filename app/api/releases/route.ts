import { NextResponse } from "next/server";
import { listReleases, saveReleases, slugify } from "@/lib/store";
import { releaseSchema, normalizeTrailerUrl } from "@/lib/validators";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const type = searchParams.get("type");
  const all = await listReleases();
  const filtered =
    type === "film" || type === "single"
      ? all.filter((r) => r.type === type)
      : all;
  return NextResponse.json({ releases: filtered });
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }
  const parsed = releaseSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Validation failed", issues: parsed.error.flatten() },
      { status: 400 }
    );
  }
  const all = await listReleases();
  const data = parsed.data;
  const base = slugify(data.title);
  let slug = base;
  let n = 2;
  while (all.some((r) => r.slug === slug)) {
    slug = `${base}-${n}`;
    n += 1;
  }
  const now = new Date().toISOString();
  const release = {
    ...data,
    trailerEmbedUrl: normalizeTrailerUrl(data.trailerEmbedUrl),
    id: `rel-${Date.now()}`,
    slug,
    createdAt: now,
    updatedAt: now,
  };
  const next = [...all, release];
  await saveReleases(next);
  return NextResponse.json({ release }, { status: 201 });
}
