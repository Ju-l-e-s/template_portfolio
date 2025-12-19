"use client";

import { useTranslations } from "next-intl";

export function NewSection() {
  const t = useTranslations("new_section");

  return (
    <section
      id="new-section"
      className="relative w-full h-[100svh] md:h-[100dvh] snap-start snap-always scroll-mt-24 flex flex-col items-center justify-center bg-bg"
    >
      <div className="mx-auto w-full max-w-5xl px-6 text-center">
        <h2 className="text-xs font-mono uppercase tracking-widest text-accent-a">{t("label")}</h2>
        <h3 className="text-3xl font-bold text-text">{t("title")}</h3>
        <p className="mt-3 text-sm text-muted">{t("description")}</p>
      </div>
    </section>
  );
}
