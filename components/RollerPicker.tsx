"use client";

import { useState } from "react";
import { MessageCircle } from "lucide-react";
import { LinkButton } from "@/components/LinkButton";
import { cn } from "@/lib/utils";
import { panduanRoller, ukuranRoller } from "@/data/produk";

export function RollerPicker({ whatsapp }: { whatsapp: string }) {
  const [gram, setGram] = useState(9);
  const panduan = panduanRoller(gram);
  const pesan = `Halo, saya mau pesan Paketan Full Upgrade CVT HK Racing dengan roller ${gram} gram. Motor saya: (isi tipe dan tahun)`;
  const href = `https://wa.me/${whatsapp}?text=${encodeURIComponent(pesan)}`;

  return (
    <div className="space-y-6">
      <div role="group" aria-label="Pilih ukuran roller dalam gram" className="flex flex-wrap gap-2">
        {ukuranRoller.map((g) => (
          <button
            key={g}
            type="button"
            aria-pressed={gram === g}
            onClick={() => setGram(g)}
            className={cn(
              "h-12 min-w-14 rounded-full border px-4 font-heading text-lg font-bold italic transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-volt",
              gram === g
                ? "border-volt bg-volt text-hk-950"
                : "border-hk-600 bg-hk-800/60 text-hk-100 hover:border-volt/60"
            )}
          >
            {g}
          </button>
        ))}
      </div>

      <div className="rounded-xl border border-hk-600 bg-hk-900/70 p-5" aria-live="polite">
        <p className="font-heading text-2xl font-bold italic text-white">
          Roller {gram} gram: {panduan.judul}
        </p>
        <p className="mt-2 max-w-xl leading-relaxed text-hk-300">{panduan.isi}</p>
        <p className="mt-3 text-sm text-hk-300/80">
          Ini panduan umum, bukan jaminan hasil. Tanyakan ke mekanik atau admin sebelum memesan.
        </p>
      </div>

      <LinkButton
        href={href}
        target="_blank"
        rel="noreferrer"
        className="bg-volt font-semibold text-hk-950 hover:bg-volt/90"
      >
        <MessageCircle className="size-4" />
        Pesan dengan roller {gram} gram
      </LinkButton>
    </div>
  );
}
