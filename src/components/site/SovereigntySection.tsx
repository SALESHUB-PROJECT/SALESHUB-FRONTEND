import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Briefcase,
  Building2,
  Calculator,
  Check,
  Cloud,
  DatabaseBackup,
  Factory,
  FileSearch,
  Fingerprint,
  FlaskConical,
  Gem,
  Globe2,
  Landmark,
  Laptop,
  Layers,
  LifeBuoy,
  LockKeyhole,
  MapPin,
  Scale,
  ScrollText,
  Server,
  Shield,
  ShieldCheck,
  Stethoscope,
  UserCog,
  Users,
  Building,
  BrainCircuit,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { commercialPolicy } from "@/lib/commercial-policy";
import { sovereigntyCopy } from "@/lib/sovereignty";
import type { LanguageCode } from "@/lib/translations";
import agentArgus from "@/assets/66a69f21-f2dc-4a0a-90bc-03db38c2ea01.png";
import agentAtlas from "@/assets/2a7470dc-33fe-41fc-9ce9-4c8c46add9e5.png";
import agentLyra from "@/assets/a76fb61d-835b-401f-8962-94851c9fe7f0.png";

const logoSrc = "/heroes-one-logo.webp";
const { deployment } = commercialPolicy;

const modeMeta = [
  { icon: Cloud, tag: "Private Cloud", status: deployment.privateCloud },
  { icon: Server, tag: "Dedicated Server", status: deployment.dedicatedServer },
  { icon: Building, tag: "On-Premise", status: deployment.onPremise },
];
const rangeNames = ["Heroes One Cloud", "Heroes One Private", "Heroes One Sovereign"];
const rangeIcons = [Cloud, Server, ShieldCheck];
const sectorIcons = [
  Scale,
  ScrollText,
  Stethoscope,
  Landmark,
  Calculator,
  Shield,
  Building2,
  FlaskConical,
  Factory,
  Briefcase,
  Gem,
  Globe2,
];
const safeguardIcons = [
  LockKeyhole,
  Fingerprint,
  UserCog,
  FileSearch,
  DatabaseBackup,
  Layers,
  MapPin,
  LifeBuoy,
];

const flows = [
  "M62 76 C 110 120, 150 150, 200 200",
  "M200 40 L 200 200",
  "M338 76 C 290 120, 250 150, 200 200",
  "M52 338 C 100 300, 150 260, 200 215",
  "M348 338 C 300 300, 250 260, 200 215",
];

function StatusBadge({ available, label }: { available: boolean; label: string }) {
  return (
    <span
      className={
        available
          ? "rounded-full bg-primary px-3 py-1 text-[11px] font-extrabold text-primary-foreground"
          : "rounded-full border border-border bg-surface px-3 py-1 text-[11px] font-extrabold text-muted-foreground"
      }
    >
      {label}
    </span>
  );
}

function Rack({ units, className }: { units: number; className: string }) {
  return (
    <div
      className={`sov-rack absolute flex flex-col justify-center gap-[7%] p-[1.6%] ${className}`}
    >
      {Array.from({ length: units }, (_, index) => (
        <div
          key={index}
          className="sov-unit flex flex-1 items-center gap-[6%] rounded-[3px] px-[7%]"
        >
          <span className="sov-led" style={{ animationDelay: `${index * 0.37}s` }} />
          <span
            className="sov-led sov-led-alt"
            style={{ animationDelay: `${index * 0.23 + 0.5}s` }}
          />
          <span className="sov-bar ml-auto" />
        </div>
      ))}
    </div>
  );
}

function PrivateInfraVisual({ label }: { label: string }) {
  return (
    <div
      role="img"
      aria-label={label}
      dir="ltr"
      className="sov-scene relative mx-auto aspect-square w-full max-w-[540px]"
    >
      <div className="sp-halo absolute inset-[10%] rounded-full" />
      <div className="sov-particles absolute inset-0" />
      <div className="sov-ring absolute inset-x-[4%] top-[52%] h-[38%]" />

      <svg viewBox="0 0 400 400" className="absolute inset-0 size-full" aria-hidden="true">
        <defs>
          <linearGradient id="sov-shield-fill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="var(--sov-glow)" stopOpacity="0.22" />
            <stop offset="1" stopColor="var(--sov-glow)" stopOpacity="0.03" />
          </linearGradient>
        </defs>
        {flows.map((path, index) => (
          <g key={path}>
            <path d={path} className="sov-flow" fill="none" />
            <circle r="3.2" className="sov-packet">
              <animateMotion
                dur={`${3 + index * 0.4}s`}
                begin={`${index * 0.5}s`}
                repeatCount="indefinite"
                path={path}
              />
            </circle>
          </g>
        ))}
        <path
          d="M200 92 L296 126 V214 C296 274 254 310 200 330 C146 310 104 274 104 214 V126 Z"
          fill="url(#sov-shield-fill)"
          className="sov-shield"
        />
        <path
          d="M200 80 L308 118 V214 C308 284 260 324 200 346 C140 324 92 284 92 214 V118 Z"
          fill="none"
          className="sov-shield-outer"
        />
      </svg>

      <Rack units={4} className="left-[29%] top-[44%] h-[27%] w-[13%] sov-rack-left" />
      <Rack units={4} className="right-[29%] top-[44%] h-[27%] w-[13%] sov-rack-right" />
      <div className="absolute left-1/2 top-[33%] h-[42%] w-[21%] -translate-x-1/2">
        <Rack units={6} className="inset-0 sov-rack-main" />
        <div className="absolute inset-x-[8%] -top-[9%] rounded-md bg-card p-[5%] shadow-lg">
          <img src={logoSrc} alt="" width={1200} height={241} className="h-auto w-full" />
        </div>
      </div>

      <div className="sov-lock absolute left-1/2 top-[76%] grid size-[11%] -translate-x-1/2 place-items-center rounded-full">
        <svg
          viewBox="0 0 24 24"
          className="size-[58%]"
          aria-hidden="true"
          fill="none"
          strokeWidth="2"
          strokeLinecap="round"
        >
          <path d="M8 11V8a4 4 0 0 1 8 0v3" className="sov-shackle" />
          <rect x="5" y="11" width="14" height="10" rx="2.5" className="sov-lock-body" />
        </svg>
      </div>

      {[
        { src: agentArgus, className: "left-[4%] top-[6%]", delay: "0s" },
        { src: agentAtlas, className: "left-1/2 top-0 -ml-[8%]", delay: "-2s" },
        { src: agentLyra, className: "right-[4%] top-[6%]", delay: "-4s" },
      ].map(({ src, className, delay }) => (
        <div
          key={src}
          className={`sov-screen sp-float absolute aspect-square w-[16%] overflow-hidden rounded-xl ${className}`}
          style={{ animationDelay: delay }}
        >
          <img src={src} alt="" loading="lazy" className="size-full object-cover object-top" />
        </div>
      ))}

      {[
        { Icon: Users, className: "left-[5%] bottom-[5%]" },
        { Icon: Laptop, className: "right-[5%] bottom-[5%]" },
      ].map(({ Icon, className }) => (
        <div
          key={className}
          className={`sov-node absolute grid size-[13%] place-items-center rounded-full ${className}`}
        >
          <Icon className="size-[46%]" />
        </div>
      ))}
    </div>
  );
}

export function SovereigntySection({
  lang,
  onContact,
}: {
  lang: LanguageCode;
  onContact: () => void;
}) {
  const t = sovereigntyCopy[lang];
  const statusLabel = (status: string) =>
    status === "available" ? t.status.available : t.status.study;

  return (
    <section id="sovereignty" aria-labelledby="sovereignty-title">
      <div className="sov-hero overflow-hidden text-primary-foreground">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-24 lg:grid-cols-[1.05fr_0.95fr] lg:px-8">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-primary-foreground/20 bg-primary-foreground/8 px-4 py-2 text-xs font-extrabold uppercase text-accent">
              <ShieldCheck className="size-4" />
              {t.badge}
            </p>
            <h2
              id="sovereignty-title"
              className="mt-6 text-balance text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl"
            >
              {t.title}
            </h2>
            <p className="mt-5 text-xl font-semibold text-primary-foreground/90">{t.subtitle}</p>
            <div className="mt-6 space-y-4 text-base leading-relaxed text-primary-foreground/75">
              {t.description.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <ul className="mt-8 flex flex-wrap gap-2">
              {t.keywords.map((keyword) => (
                <li
                  key={keyword}
                  className="rounded-md border border-primary-foreground/15 bg-primary-foreground/6 px-3 py-1.5 text-xs font-bold text-primary-foreground/85"
                >
                  {keyword}
                </li>
              ))}
            </ul>
            <div className="mt-9 flex flex-wrap gap-3">
              <Button size="lg" onClick={onContact}>
                {t.cta.primary}
                <ArrowRight className="size-4 rtl:rotate-180" />
              </Button>
            </div>
          </div>
          <PrivateInfraVisual label={t.visualAlt} />
        </div>
      </div>

      <div className="border-b border-border bg-background py-24">
        <div className="mx-auto max-w-7xl space-y-24 px-5 lg:px-8">
          <div>
            <h3 className="text-balance text-3xl font-bold sm:text-4xl">{t.modesTitle}</h3>
            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {t.modes.map(({ name, points }, index) => {
                const meta = modeMeta[index];
                if (!meta) return null;
                const Icon = meta.icon;
                return (
                  <article
                    key={name}
                    className="sp-card rounded-xl border border-border bg-card p-7"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <span className="sov-icon grid size-14 place-items-center rounded-xl bg-primary/10 text-primary">
                        <Icon className="size-7" />
                      </span>
                      <StatusBadge
                        available={meta.status === "available"}
                        label={statusLabel(meta.status)}
                      />
                    </div>
                    <h4 className="mt-6 text-2xl font-bold">{name}</h4>
                    {meta.tag.toLowerCase() !== name.toLowerCase() && (
                      <p className="mt-1 text-xs font-extrabold uppercase text-accent">
                        {meta.tag}
                      </p>
                    )}
                    <ul className="mt-6 space-y-3 text-sm text-muted-foreground">
                      {points.map((point) => (
                        <li key={point} className="flex gap-3">
                          <Check className="mt-0.5 size-4 shrink-0 text-primary" />
                          {point}
                        </li>
                      ))}
                    </ul>
                  </article>
                );
              })}
            </div>
          </div>

          <div className="sov-hero overflow-hidden rounded-2xl p-8 text-primary-foreground sm:p-12">
            <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
              <div>
                <span className="sov-icon grid size-14 place-items-center rounded-xl bg-primary-foreground/10 text-accent">
                  <BrainCircuit className="size-7" />
                </span>
                <h3 className="mt-6 text-balance text-3xl font-bold sm:text-4xl">{t.ai.title}</h3>
                <p className="mt-5 leading-relaxed text-primary-foreground/75">{t.ai.text}</p>
                <p className="mt-6 inline-block rounded-full border border-primary-foreground/25 px-3 py-1 text-[11px] font-extrabold text-primary-foreground/85">
                  {statusLabel(deployment.privateAi)}
                </p>
              </div>
              <ul className="grid gap-3 sm:grid-cols-2">
                {t.ai.points.map((point) => (
                  <li
                    key={point}
                    className="flex gap-3 rounded-lg border border-primary-foreground/12 bg-primary-foreground/6 p-4 text-sm font-semibold"
                  >
                    <Check className="mt-0.5 size-4 shrink-0 text-accent" />
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div>
            <h3 className="max-w-3xl text-balance text-3xl font-bold sm:text-4xl">
              {t.sectors.title}
            </h3>
            <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {t.sectors.items.map((sector, index) => {
                const Icon = sectorIcons[index] ?? Briefcase;
                return (
                  <li
                    key={sector}
                    className="sp-card group flex items-center gap-4 rounded-xl border border-border bg-card p-5"
                  >
                    <span className="grid size-11 shrink-0 place-items-center rounded-lg bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                      <Icon className="size-5" />
                    </span>
                    <span className="text-sm font-bold leading-snug">{sector}</span>
                  </li>
                );
              })}
            </ul>
          </div>

          <div>
            <h3 className="max-w-3xl text-balance text-3xl font-bold sm:text-4xl">
              {t.safeguards.title}
            </h3>
            <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {t.safeguards.items.map((item, index) => {
                const Icon = safeguardIcons[index] ?? ShieldCheck;
                return (
                  <li key={item} className="sp-card rounded-xl border border-border bg-surface p-6">
                    <Icon className="size-7 text-accent" />
                    <p className="mt-4 font-bold leading-snug">{item}</p>
                  </li>
                );
              })}
            </ul>
            <p className="mt-5 max-w-3xl text-xs text-muted-foreground">{t.safeguards.note}</p>
          </div>

          <div>
            <h3 className="text-balance text-3xl font-bold sm:text-4xl">{t.range.title}</h3>
            <p className="mt-3 text-lg font-semibold text-primary">{t.range.tagline}</p>
            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {t.range.positions.map((position, index) => {
                const Icon = rangeIcons[index] ?? Cloud;
                return (
                  <article
                    key={position}
                    className="sp-card rounded-xl border border-border bg-card p-7"
                  >
                    <Icon className="size-8 text-primary" />
                    <h4 className="mt-5 text-xl font-bold">{rangeNames[index]}</h4>
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{position}</p>
                    <p className="mt-6 text-xs font-extrabold uppercase text-accent">
                      {t.range.quote}
                    </p>
                  </article>
                );
              })}
            </div>
          </div>

          <div className="rounded-2xl border border-primary/25 bg-primary/10 p-8 text-center sm:p-14">
            <h3 className="mx-auto max-w-3xl text-balance text-3xl font-bold sm:text-5xl">
              {t.cta.title}
            </h3>
            <p className="mx-auto mt-5 max-w-2xl text-muted-foreground">{t.cta.text}</p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Button size="lg" onClick={onContact}>
                {t.cta.primary}
                <ArrowRight className="size-4 rtl:rotate-180" />
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link to="/contact">{t.cta.secondary}</Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
