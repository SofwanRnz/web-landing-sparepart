import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Spotlight } from "@/components/aceternity/Spotlight";
import { AnimatedCard } from "@/components/aceternity/AnimatedCard";
import { FadeIn } from "@/components/aceternity/FadeIn";
import { GlowCard } from "@/components/aceternity/GlowCard";
import { TiltCard } from "@/components/aceternity/TiltCard";
import { LinkButton } from "@/components/LinkButton";
import { RollerPicker } from "@/components/RollerPicker";
import { ChevronDown, Gift, MessageCircle } from "lucide-react";
import {
  brand,
  faq,
  isiPaket,
  keunggulan,
  langkahPesan,
  waLink,
} from "@/data/produk";

const navLinks = [
  { href: "#paket", label: "Isi paket" },
  { href: "#roller", label: "Pilih roller" },
  { href: "#pesan", label: "Cara pesan" },
  { href: "#faq", label: "Tanya jawab" },
];

const pesanUmum = "Halo, saya mau tanya Paketan Full Upgrade CVT HK Racing untuk matic Honda.";

export default function LandingPage() {
  return (
    <div className="relative min-h-screen overflow-x-clip bg-hk-900 text-hk-100 selection:bg-volt/30">
      <div
        aria-hidden="true"
        className="racing-stripes pointer-events-none absolute inset-x-0 top-0 h-[820px]"
      />
      <Spotlight className="-top-40 left-0 md:-top-20 md:left-60" fill="#6ea0ff" />

      {/* Navbar */}
      <header className="sticky top-0 z-20 border-b border-hk-600/40 bg-hk-900/75 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-6">
          <a href="#" className="font-heading text-xl font-extrabold italic tracking-tight text-white">
            HK<span className="text-volt">Racing</span>
          </a>
          <nav aria-label="Navigasi utama" className="hidden gap-6 text-sm text-hk-300 md:flex">
            {navLinks.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="rounded transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-volt"
              >
                {l.label}
              </a>
            ))}
          </nav>
          <LinkButton
            href={waLink(pesanUmum)}
            target="_blank"
            rel="noreferrer"
            size="sm"
            className="bg-volt font-semibold text-hk-950 hover:bg-volt/90"
          >
            <MessageCircle className="size-4" />
            WhatsApp
          </LinkButton>
        </div>
      </header>

      <main className="relative z-10 mx-auto max-w-5xl space-y-28 px-6 pb-24">
        {/* Hero */}
        <section className="grid items-center gap-12 pt-16 md:grid-cols-[1.1fr_1fr] md:pt-24">
          <div className="space-y-6">
            <FadeIn>
              <Badge className="gap-1.5 border border-volt/40 bg-volt/10 px-3 py-1 text-volt">
                <Gift className="size-3.5" />
                Gratis ring pully
              </Badge>
            </FadeIn>
            <FadeIn delay={0.1}>
              <h1 className="font-heading text-4xl font-extrabold italic leading-[1.05] tracking-tight text-white sm:text-5xl lg:text-6xl">
                Satu paket upgrade CVT untuk matic Honda-mu
              </h1>
            </FadeIn>
            <FadeIn delay={0.2}>
              <p className="max-w-lg text-base leading-relaxed text-hk-300 md:text-lg">
                Per CVT, per sentri, dan roller dari {brand.name} dalam satu
                paket. Pilih bobot roller sesuai kebutuhanmu, lalu pesan lewat
                WhatsApp.
              </p>
            </FadeIn>
            <FadeIn delay={0.3} className="flex flex-wrap gap-3 pt-2">
              <LinkButton
                href={waLink(pesanUmum)}
                target="_blank"
                rel="noreferrer"
                className="bg-volt font-semibold text-hk-950 hover:bg-volt/90"
              >
                <MessageCircle className="size-4" />
                Pesan lewat WhatsApp
              </LinkButton>
              <LinkButton
                href="#paket"
                variant="outline"
                className="border-hk-600 bg-hk-800/50 text-hk-100 hover:bg-hk-800 hover:text-white"
              >
                Lihat isi paket
              </LinkButton>
            </FadeIn>
          </div>

          <FadeIn delay={0.35}>
            <TiltCard>
              <div className="overflow-hidden rounded-2xl border border-hk-600 bg-hk-950 shadow-2xl shadow-black/40">
                <Image
                  src="/images/hk-racing-paket.jpg"
                  alt="Poster Paketan Full Upgrade All Matic Honda dari HK Racing: per CVT kuning, per sentri biru, dan roller oranye"
                  width={1080}
                  height={1059}
                  priority
                  className="h-auto w-full"
                />
              </div>
            </TiltCard>
          </FadeIn>
        </section>

        {/* Isi paket */}
        
{/* Isi paket */}
<section id="paket" className="space-y-8">
  <div className="max-w-2xl space-y-2">
    <h2 className="font-heading text-3xl font-extrabold italic tracking-tight text-white">
      Isi paket
    </h2>
    <p className="text-hk-300">
      Tiga komponen CVT yang bekerja bersama. Ini fungsi masing-masing.
    </p>
  </div>

  <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
    {isiPaket.map((p, idx) => {
      const harga = [
        "Rp 85.000",
        "Rp 45.000",
        "Rp 35.000",
      ][idx];

      return (
        <AnimatedCard key={p.nama} delay={idx * 0.1}>
          <GlowCard>
            <Card className="h-full gap-0 overflow-hidden border border-hk-600 bg-hk-800/60 p-0 text-hk-100 ring-0 transition-colors hover:border-volt/50">

              <Image
                src={p.gambar}
                alt={`${p.nama} HK Racing`}
                width={360}
                height={360}
                className="h-64 w-full object-cover"
                style={{ objectPosition: p.posisi }}
              />

              <CardHeader className="pt-5">
                <CardTitle className="font-heading text-xl font-bold italic">
                  {p.nama}
                </CardTitle>

                <CardDescription className="text-sm leading-relaxed text-hk-300">
                  {p.fungsi}
                </CardDescription>
              </CardHeader>

              <CardContent className="flex flex-wrap gap-1.5 pb-4 pt-3">
                {p.chip.map((c) => (
                  <Badge
                    key={c}
                    variant="outline"
                    className="border-hk-600 text-xs text-hk-100"
                  >
                    {c}
                  </Badge>
                ))}
              </CardContent>

              {/* Harga Produk */}
              <div className="mx-5 mb-5 border-t border-hk-600/60 pt-4">
                <p className="text-sm text-hk-300">
                  Harga produk
                </p>

                <p className="mt-1 text-2xl font-extrabold text-volt">
                  {harga}
                </p>

                <LinkButton
                  href={waLink(
                    `Halo, saya mau pesan ${p.nama} HK Racing dengan harga ${harga}. Apakah stok tersedia?`
                  )}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-4 w-full bg-volt font-semibold text-hk-950 hover:bg-volt/90"
                >
                  <MessageCircle className="size-4" />
                  Pesan sekarang
                </LinkButton>
              </div>

            </Card>
          </GlowCard>
        </AnimatedCard>
      );
    })}
  </div>
</section>


        {/* Keunggulan */}
        <section className="space-y-2">
          <h2 className="font-heading text-3xl font-extrabold italic tracking-tight text-white">
            Kenapa beli satu paket
          </h2>
          <dl className="pt-6">
            {keunggulan.map((k) => {
              const Icon = k.icon;
              return (
                <div
                  key={k.judul}
                  className="grid gap-3 border-t border-hk-600/50 py-6 md:grid-cols-[300px_1fr]"
                >
                  <dt className="flex items-center gap-3 font-semibold text-white">
                    <span className="flex size-9 items-center justify-center rounded-md border border-hk-600 bg-hk-800">
                      <Icon className="size-4 text-volt" />
                    </span>
                    {k.judul}
                  </dt>
                  <dd className="max-w-xl leading-relaxed text-hk-300">{k.isi}</dd>
                </div>
              );
            })}
          </dl>
        </section>

        {/* Pilih roller */}
        <section id="roller" className="space-y-8">
          <div className="max-w-2xl space-y-2">
            <h2 className="font-heading text-3xl font-extrabold italic tracking-tight text-white">
              Pilih ukuran roller
            </h2>
            <p className="text-hk-300">
              Ketuk ukuran untuk melihat panduan umumnya, lalu pesan dengan ukuran itu.
            </p>
          </div>
          <RollerPicker whatsapp={brand.whatsapp} />
        </section>

        {/* Cara pesan */}
        <section id="pesan" className="space-y-8">
          <h2 className="font-heading text-3xl font-extrabold italic tracking-tight text-white">
            Cara pesan
          </h2>
          <ol className="grid gap-6 md:grid-cols-3">
            {langkahPesan.map((l, i) => (
              <li key={l.judul} className="space-y-2 border-t-2 border-volt pt-4">
                <p className="font-heading text-sm font-semibold text-volt">Langkah {i + 1}</p>
                <p className="font-semibold text-white">{l.judul}</p>
                <p className="text-sm leading-relaxed text-hk-300">{l.isi}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* FAQ */}
        <section id="faq" className="max-w-2xl space-y-6">
          <h2 className="font-heading text-3xl font-extrabold italic tracking-tight text-white">
            Tanya jawab
          </h2>
          <div className="divide-y divide-hk-600/50 border-y border-hk-600/50">
            {faq.map((f) => (
              <details key={f.q} className="group py-4">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-volt">
                  {f.q}
                  <ChevronDown className="size-4 shrink-0 text-volt transition-transform group-open:rotate-180" />
                </summary>
                <p className="mt-3 leading-relaxed text-hk-300">{f.a}</p>
              </details>
            ))}
          </div>
        </section>

        {/* CTA akhir */}
        <section className="rounded-2xl border border-hk-600 bg-hk-800/60 p-8 md:p-10">
          <h2 className="font-heading text-3xl font-extrabold italic tracking-tight text-white">
            Siap upgrade CVT?
          </h2>
          <p className="mt-3 max-w-lg leading-relaxed text-hk-300">
            Kirim tipe motor dan ukuran roller yang kamu pilih. Admin akan
            membalas dengan ketersediaan dan harga.
          </p>
          <LinkButton
            href={waLink(pesanUmum)}
            target="_blank"
            rel="noreferrer"
            className="mt-6 bg-volt font-semibold text-hk-950 hover:bg-volt/90"
          >
            <MessageCircle className="size-4" />
            Pesan lewat WhatsApp
          </LinkButton>
        </section>
      </main>

      <footer className="relative z-10 border-t border-hk-600/40 px-6 py-6 text-center text-sm text-hk-300">
        Landing page latihan Modul 9 Praktikum Pemrograman Web, dibuat dengan
        Next.js 16, shadcn/ui, Motion, dan Lucide React.
      </footer>
    </div>
  );
}
