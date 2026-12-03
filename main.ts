// Apakah semua air sama? — v3.
//
// Angle v3 (baru; bukan sudut harga v1, bukan sudut dinosaurus v2):
// rasa. Air kelapa manis, air laut asin, air hujan tawar — tiga rasa
// yang bisa dirasakan siapa pun, padahal rumus ketiganya sama: H2O.
// Yang membedakan air bukan molekulnya, melainkan mineral dan zat
// yang dibawanya. Satu pertanyaan "kenapa", tiga bukti konkret, dan
// tutupannya rumus kimia yang membalik pertanyaan itu sendiri.
// Dinilai: jawaban + alasan, kelucuan, ketajaman, kejelasan, orisinalitas.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const LIMIT = 140;

const LINE =
  "Tidak — kalau semua air sama, kenapa air kelapa manis, air laut asin, dan air hujan tawar, padahal ketiganya sama-sama H2O?";

type Check = { ok: boolean; why: string };

function checks(line: string): Check[] {
  const size = [...line].length;
  return [
    { ok: size >= 1 && size <= LIMIT, why: `panjang ${size} karakter (batas ${LIMIT})` },
    { ok: line === line.trim(), why: "tanpa spasi di ujung" },
    { ok: line.startsWith("Tidak"), why: "menjawab pertanyaan langsung" },
    { ok: line.includes("kenapa"), why: "memuat alasan dalam bentuk pertanyaan" },
    { ok: line.includes("H2O"), why: "ditutup rumus kimia yang sama untuk ketiganya" },
    { ok: line.endsWith("?"), why: "pertanyaan kenapa ditutup tanda tanya" },
    { ok: !line.includes("\n"), why: "satu baris" },
  ];
}

function outputDir(): string {
  const env = process.env.MAKEFUN_OUTPUT_DIR;
  if (env !== undefined && env.trim() !== "") return env;
  const here = dirname(fileURLToPath(import.meta.url));
  return join(here, "output");
}

function run(): void {
  for (const c of checks(LINE)) {
    if (!c.ok) throw new Error(`gate gagal: ${c.why}`);
  }
  const dir = outputDir();
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "entry.txt"), LINE, { encoding: "utf8" });
}

run();
