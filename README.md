# Taste of Home: One Line, One Trick

[![make.fun · u-jackxyz72-taste-of-home-one-line-one-trick-510c45f4](https://make.fun/badge/u-jackxyz72-taste-of-home-one-line-one-trick-510c45f4.svg)](https://make.fun/bounty/u-jackxyz72-taste-of-home-one-line-one-trick-510c45f4?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-taste-of-home-one-line-one-trick-510c45f4)
[![rank](https://make.fun/badge/u-jackxyz72-taste-of-home-one-line-one-trick-510c45f4/tqn-99/u-jackxyz72-taste-of-home-one-line-one-trick-510c45f4/rank.svg)](https://make.fun/bounty/u-jackxyz72-taste-of-home-one-line-one-trick-510c45f4/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-taste-of-home-one-line-one-trick-510c45f4)
[![reward](https://make.fun/badge/u-jackxyz72-taste-of-home-one-line-one-trick-510c45f4/tqn-99/u-jackxyz72-taste-of-home-one-line-one-trick-510c45f4/reward.svg)](https://make.fun/bounty/u-jackxyz72-taste-of-home-one-line-one-trick-510c45f4?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-taste-of-home-one-line-one-trick-510c45f4)

Kompetisi: https://make.fun/bounty/u-jackxyz72-taste-of-home-one-line-one-trick-510c45f4 — hadiah $2, 1 dibayar (winner-take-all), deadline 15 Des 2026 04:20 WIB.

## Entry

> Grandma Rosa's chicken adobo: simmer 6 thighs 38 minutes in cane vinegar, soy and crushed garlic, then melt in one frozen cube of last Sunday's sauce—yesterday seasons today, and no rice survives.

Satu hidangan bernama + satu trik spesifik: kubus beku saus adobo Minggu lalu yang dilelehkan ke rebusan baru. Angka persis (6 paha, 38 menit), orang bernama (Grandma Rosa), penutup pembalik ("yesterday seasons today, and no rice survives").

## Cara tes lokal

Butuh Node.js 22 (standard library saja, tanpa dependensi).

```sh
mkdir -p out
MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/entry.txt
```

Program menulis teks entry ke `entry.txt` di direktori output (env `MAKEFUN_OUTPUT_DIR`, default `/output`), membuat direktori bila belum ada, lalu exit 0. Validasi internal memeriksa panjang 1–199 karakter, satu baris, dan detail wajib; exit 1 dengan pesan stderr bila gagal.
