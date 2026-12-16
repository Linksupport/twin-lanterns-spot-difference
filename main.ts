// main.ts — Node 22, standard library only.
// Copies game/ and screenshots/ into MAKEFUN_OUTPUT_DIR (default /output),
// then writes dossier.json there via buildDossier from ./vendor/makefun-game.ts.

import { mkdir, readdir, copyFile, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { buildDossier } from "./vendor/makefun-game.ts";

const OUT = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const HERE = import.meta.dirname;

async function main(): Promise<void> {
  await mkdir(OUT, { recursive: true });
  // Copy game/ and screenshots/ recursively, preserving structure.
  const walk = async (dir: string, dest: string): Promise<void> => {
    await mkdir(dest, { recursive: true });
    for (const ent of await readdir(dir, { withFileTypes: true })) {
      if (ent.isDirectory()) await walk(join(dir, ent.name), join(dest, ent.name));
      else if (ent.isFile()) await copyFile(join(dir, ent.name), join(dest, ent.name));
    }
  };
  await walk(join(HERE, "game"), join(OUT, "game"));
  await walk(join(HERE, "screenshots"), join(OUT, "screenshots"));

  const caps = {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    game_max_files: 993,
    game_max_bytes: 50331648,
    game_path_max_bytes: 1000,
  };
  const dossier = buildDossier(OUT, caps);
  await writeFile(join(OUT, "dossier.json"), dossier, "utf8");
}

main().catch(err => {
  console.error(String(err instanceof Error ? err.message : err));
  process.exit(1);
});
