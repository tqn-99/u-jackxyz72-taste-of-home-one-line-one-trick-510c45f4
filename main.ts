// Taste of home dalam satu baris: hidangan bernama, satu trik.
// Hidangannya chicken adobo versi Grandma Rosa, bukan generik.
// Angka 6 paha dan 38 menit membuat resepnya bisa diikuti.
// Cane vinegar, soy, dan bawang putih memberi rasa gurih-asam.
// Triknya satu kubus beku saus adobo hari Minggu lalu.
// Saus lama yang dibekukan membawa kedalaman rasa semalam.
// Frasa yesterday seasons today mengikat trik itu jadi punchline.
// Penutup no rice survives memberi humor sekaligus bukti enak.
// Satu adegan dapur, satu orang bernama, satu trik saja.
// Tidak ada daftar lauk atau trik kedua yang mengaburkan.
// Batas gerbang 200 karakter dijaga validasi di bawah.
// Baris final sengaja berhenti tepat setelah twist-nya.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Grandma Rosa's chicken adobo: simmer 6 thighs 38 minutes in cane vinegar, soy and crushed garlic, then melt in one frozen cube of last Sunday's sauce—yesterday seasons today, and no rice survives.";

if (line.length < 1 || line.length > 199) {
  throw new Error(`entry length ${line.length} outside 1-199`);
}
if (line.includes("\n") || line.includes("\r")) {
  throw new Error("entry must be a single line");
}
for (const required of ["Rosa", "adobo", "38 minutes", "frozen cube", "rice"]) {
  if (!line.includes(required)) {
    throw new Error(`entry missing required detail: ${required}`);
  }
}

if (line.trim() !== line) throw new Error("entry whitespace");

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
console.log(line);
console.log(`chars=${line.length}`);
// Selesai: satu hidangan, satu trik, satu kubus saus kemarin.
