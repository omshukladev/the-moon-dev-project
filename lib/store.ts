import { promises as fs } from "node:fs";
import path from "node:path";
import type { Release } from "@/lib/types";
import { seedReleases } from "@/lib/seeds";

const dataFile = path.join(process.cwd(), "data", "releases.json");

async function readFileSafe(): Promise<Release[] | null> {
  try {
    const raw = await fs.readFile(dataFile, "utf-8");
    const parsed = JSON.parse(raw) as Release[];
    if (Array.isArray(parsed)) return parsed;
    return null;
  } catch {
    return null;
  }
}

async function writeFileSafe(releases: Release[]): Promise<void> {
  try {
    await fs.mkdir(path.dirname(dataFile), { recursive: true });
    await fs.writeFile(dataFile, JSON.stringify(releases, null, 2), "utf-8");
  } catch {
    return;
  }
}

export async function listReleases(): Promise<Release[]> {
  const stored = await readFileSafe();
  if (stored && stored.length > 0) return stored;
  await writeFileSafe(seedReleases);
  return seedReleases;
}

export async function saveReleases(releases: Release[]): Promise<void> {
  await writeFileSafe(releases);
}

export function slugify(title: string): string {
  return (
    title
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 60) || "release"
  );
}
