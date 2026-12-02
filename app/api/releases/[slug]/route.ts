import { NextResponse } from "next/server";
import { listReleases, saveReleases } from "@/lib/store";
import { releasePatchSchema, normalizeTrailerUrl } from "@/lib/validators";

async function find(slug: string) {
  const all = await listReleases();
  const release = all.find((r) => r.slug === slug || r.id === slug);
  return { all, release };
}

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params;
  const { release } = await find(slug);
  if (!release) {
    return NextResponse.json({ error: "Release not found" }, { status: 404 });
  }
  return NextResponse.json({ release });
}

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params;
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }
  const parsed = releasePatchSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Validation failed", issues: parsed.error.flatten() },
      { status: 400 }
    );
  }
  const { all, release } = await find(slug);
  if (!release) {
    return NextResponse.json({ error: "Release not found" }, { status: 404 });
  }
  const patch = { ...parsed.data };
  if (patch.trailerEmbedUrl) {
    patch.trailerEmbedUrl = normalizeTrailerUrl(patch.trailerEmbedUrl);
  }
  const updated = {
    ...release,
    ...patch,
    updatedAt: new Date().toISOString(),
  };
  const next = all.map((r) => (r.slug === release.slug ? updated : r));
  await saveReleases(next);
  return NextResponse.json({ release: updated });
}

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params;
  const { searchParams } = new URL(request.url);
  const force = searchParams.get("force") === "true";
  const { all, release } = await find(slug);
  if (!release) {
    return NextResponse.json({ error: "Release not found" }, { status: 404 });
  }
  if (release.seed && !force) {
    return NextResponse.json(
      { error: "Seed releases are protected. Pass ?force=true to delete." },
      { status: 403 }
    );
  }
  const next = all.filter((r) => r.slug !== release.slug);
  await saveReleases(next);
  return NextResponse.json({ ok: true });
}
