import { Link } from "react-router-dom";

import { useLanguage } from "../../context/LanguageContext";
import { useTheme } from "../../context/ThemeContext";

import { SectionSurface } from "../ui/SectionSurface";

export function HeroSection() {
  const { t } = useLanguage();
  const { theme } = useTheme();

  const isDark = theme === "dark";

  return (
    <SectionSurface variant="hero">
      <section className="relative isolate overflow-hidden px-4 py-24 sm:px-6 sm:py-32 lg:px-8 lg:py-40">
        {/* Coding wallpaper */}
        <div
          className="pointer-events-none absolute -inset-4 -z-20 bg-cover bg-center opacity-45 blur-[2px] dark:opacity-55"
          style={{
            backgroundImage: "url('/images/brand/hero-code.jpg')",
          }}
          aria-hidden="true"
        />

        {/* Theme-aware overlay */}
        <div
          className={`pointer-events-none absolute inset-0 -z-10 ${
            isDark
              ? "bg-gradient-to-b from-slate-950/45 via-slate-950/65 to-slate-950/85"
              : "bg-gradient-to-b from-white/60 via-slate-100/75 to-slate-100/90"
          }`}
          aria-hidden="true"
        />

        {/* Subtle blue glow */}
        <div
          className={`pointer-events-none absolute inset-0 -z-10 ${
            isDark
              ? "bg-[radial-gradient(ellipse_at_center,rgba(37,99,235,0.12),transparent_65%)]"
              : "bg-[radial-gradient(ellipse_at_center,rgba(59,130,246,0.08),transparent_65%)]"
          }`}
          aria-hidden="true"
        />

        {/* Hero content */}
        <div className="relative mx-auto flex max-w-7xl flex-col items-center text-center 2xl:max-w-[1600px]">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-blue-500 sm:text-sm sm:tracking-[0.25em] dark:text-blue-400">
            {t.hero.eyebrow}
          </p>

          <h1 className="mt-5 max-w-4xl text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl 2xl:text-7xl">
            {t.hero.title}
          </h1>

          <p
            className={`mt-8 max-w-3xl text-lg leading-8 sm:text-xl sm:leading-9 ${
              isDark ? "text-slate-300" : "text-slate-600"
            }`}
          >
            {t.hero.description}
          </p>

          {/* CTA buttons */}
          <div className="mt-9 flex w-full flex-col justify-center gap-3 sm:mt-10 sm:w-auto sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
            <a
              href="#projects"
              className="w-full rounded-full bg-blue-500 px-6 py-3 text-center text-sm font-semibold text-white transition hover:bg-blue-400 sm:w-auto"
            >
              {t.hero.exploreProjects}
            </a>

            <Link
              to="/about"
              className={`w-full rounded-full border px-6 py-3 text-center text-sm font-semibold transition sm:w-auto ${
                isDark
                  ? "border-slate-700 text-slate-200 hover:border-slate-500 hover:text-white"
                  : "border-slate-300 text-slate-700 hover:border-slate-400 hover:text-slate-950"
              }`}
            >
              {t.hero.learnMore}
            </Link>
          </div>
        </div>
      </section>
    </SectionSurface>
  );
}
