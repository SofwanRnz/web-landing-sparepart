import { Gift, Gauge, PackageCheck, type LucideIcon } from "lucide-react";

export const brand = {
  name: "HK Racing",
  paket: "Paketan Full Upgrade CVT All Matic Honda",
  // TODO: ganti dengan nomor WhatsApp penjual (format internasional, tanpa + atau 0 di depan)
  whatsapp: "6281234567890",
};

export function waLink(pesan: string) {
  return `https://wa.me/${brand.whatsapp}?text=${encodeURIComponent(pesan)}`;
}

export const isiPaket = [
  {
    nama: "Per CVT",
    gambar: "/images/per-cvt.jpg",
    posisi: "center 40%",
    fungsi:
      "Pegas utama di pulley belakang. Ia menentukan seberapa kuat roller ditahan sebelum bergeser, jadi ikut mengatur karakter tarikan.",
    chip: ["Warna kuning", "Kemasan kotak"],
  },
  {
    nama: "Per sentri",
    gambar: "/images/per-sentri.jpg",
    posisi: "center 30%",
    fungsi:
      "Pegas kopling sentrifugal. Ia menentukan kapan kopling mulai menggigit saat gas dibuka.",
    chip: ["Warna biru", "3 pegas"],
  },
  {
    nama: "Roller CVT",
    gambar: "/images/roller.jpg",
    posisi: "center 40%",
    fungsi:
      "Pemberat di pulley depan. Bobotnya mengatur karakter tarikan awal dan kecepatan akhir.",
    chip: ["5 sampai 13 gram", "6 roller"],
  },
];

export const ukuranRoller = [5, 6, 7, 8, 9, 10, 11, 12, 13];

export function panduanRoller(gram: number) {
  if (gram <= 7) {
    return {
      judul: "Ringan",
      isi: "Umumnya dipilih untuk tarikan awal yang terasa lebih enteng dan putaran mesin yang lebih cepat naik.",
    };
  }
  if (gram <= 10) {
    return {
      judul: "Menengah",
      isi: "Titik tengah antara tarikan awal dan kecepatan akhir. Sering dijadikan titik awal penyesuaian.",
    };
  }
  return {
    judul: "Berat",
    isi: "Umumnya dipilih untuk kecepatan akhir yang lebih tinggi dengan putaran mesin lebih rendah di kecepatan jalan. Tarikan awal terasa lebih berat.",
  };
}

export type Keunggulan = { judul: string; isi: string; icon: LucideIcon };

export const keunggulan: Keunggulan[] = [
  {
    judul: "Tiga komponen, satu merek",
    isi: "Per CVT, per sentri, dan roller datang bersama dalam satu paket, jadi kamu tidak perlu mencocokkan merek satu per satu.",
    icon: PackageCheck,
  },
  {
    judul: "Gratis ring pully",
    isi: "Poster paket mencantumkan bonus ring pully. Tanyakan syarat promonya ke admin saat memesan.",
    icon: Gift,
  },
  {
    judul: "Pilihan roller lengkap",
    isi: "Ukuran roller tersedia dari 5 sampai 13 gram, sehingga bobotnya bisa dipilih sesuai kebutuhan berkendara.",
    icon: Gauge,
  },
];

export const langkahPesan = [
  {
    judul: "Pilih ukuran roller",
    isi: "Gunakan pemilih ukuran di atas, atau lewati dan tanyakan saran ke admin.",
  },
  {
    judul: "Kirim pesan lewat WhatsApp",
    isi: "Sebutkan tipe dan tahun motor Honda matic-mu supaya admin bisa memastikan kecocokannya.",
  },
  {
    judul: "Konfirmasi dan terima paket",
    isi: "Admin mengonfirmasi ketersediaan, total harga, dan cara pengiriman atau pengambilan.",
  },
];

export const faq = [
  {
    q: "Paket ini cocok untuk motor apa?",
    a: "Paket ini dijual untuk matic Honda. Sebutkan tipe dan tahun motormu saat chat supaya admin bisa memastikan kecocokannya sebelum kamu membayar.",
  },
  {
    q: "Roller ukuran berapa yang sebaiknya saya pilih?",
    a: "Mulai dari panduan umum di bagian pemilih ukuran. Hasil sebenarnya bergantung pada kondisi motor, bobot pengendara, dan komponen lain, jadi tanyakan ke mekanik atau admin.",
  },
  {
    q: "Apakah ring pully gratis untuk semua pembelian?",
    a: "Poster paket mencantumkan gratis ring pully. Pastikan syarat promonya ke admin saat memesan.",
  },
];
