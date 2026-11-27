"use client";

import Link from "next/link";
import { useI18n } from "@/components/i18n-provider";
import { usePromoActive } from "@/lib/promo";

/** Bandeau Black Friday qui défile tout en haut du site (dans l'en-tête fixe). */
export function PromoBanner() {
  const { t, href, lang } = useI18n();
  const active = usePromoActive();
  if (!active) return null;
  const p = t.promo;

  return (
    <Link
      href={href("/#offres")}
      aria-label={`${p.title} : ${p.offer}. ${p.until}`}
      className="group block overflow-hidden bg-black text-white"
    >
      {/* Toujours de gauche à droite (la boucle en dépend), même en arabe. */}
      <div dir="ltr" aria-hidden className="flex w-max animate-marquee [animation-duration:35s] group-hover:[animation-play-state:paused]">
        {[0, 1].map((copy) => (
          <div key={copy} className="flex shrink-0">
            {Array.from({ length: 4 }, (_, i) => (
              <span key={i} dir={lang === "ar" ? "rtl" : "ltr"} className="flex h-8 shrink-0 items-center gap-3 pe-8 text-xs font-semibold whitespace-nowrap sm:text-sm">
                <span className="font-heading font-extrabold tracking-wider text-lime uppercase">{p.title}</span>
                <span>{p.offer}</span>
                <span className="text-white/60">{p.until}</span>
                <span className="text-lime">✦</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </Link>
  );
}
