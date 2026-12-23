import Link from 'next/link';
import {
  ArrowRight,
  Compass,
  Cpu,
  Eye,
  HeartHandshake,
  Leaf,
  Sparkles,
} from 'lucide-react';
import { SiteHeader } from '@/components/SiteHeader';
import { SiteFooter } from '@/components/SiteFooter';

const VALUES = [
  {
    icon: Cpu,
    title: 'Acoustic Rigor',
    desc: 'Every driver and enclosure is measured inside our anechoic bay before leaving the lab.',
  },
  {
    icon: Eye,
    title: 'Calm Industrial Design',
    desc: 'Hardware should bring visual quiet to your desk, not flashing LED clutter.',
  },
  {
    icon: Leaf,
    title: 'Repairable Longevity',
    desc: 'Replaceable earpads, modular batteries, and 100% recycled CNC aluminum chassis.',
  },
  {
    icon: HeartHandshake,
    title: 'Direct Support',
    desc: 'Real acoustic technicians in San Francisco answer every warranty and setup note.',
  },
];

export default function AboutPage() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-[#171827]">
      <SiteHeader />

      <main className="flex-1">
        {/* Hero */}
        <section className="about-hero border-b border-[#EAF3FF]">
          <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-12 lg:px-8 lg:py-20">
            <div className="lg:col-span-6">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#6538D4] shadow-sm">
                <Sparkles className="h-3.5 w-3.5" />
                About Vektor Electronics
              </span>
              <h1 className="mt-4 font-display text-4xl leading-tight text-[#171827] sm:text-5xl">
                Built for Clarity in a Noisy World.
              </h1>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#6B6E7E]">
                Founded in San Francisco by acoustic engineers and industrial
                designers, Vektor crafts spatial audio, titanium wearables, and
                modular desk tools that earn a permanent spot on your workspace.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="/products"
                  className="inline-flex items-center gap-2 rounded-full bg-[#6538D4] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#382078]"
                >
                  Explore the Lineup
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-full border border-[#D5E0F0] bg-white px-6 py-3 text-sm font-semibold text-[#171827] transition hover:border-[#6538D4]"
                >
                  Visit Our Showroom
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-[32px] border border-white bg-white p-3 shadow-[0_24px_60px_-24px_rgba(56,32,120,0.28)]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/promo_setup_banner.jpg"
                  alt="Vektor design studio desk setup"
                  referrerPolicy="no-referrer"
                  className="aspect-[16/10] w-full rounded-[24px] object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Story / Mission / Vision */}
        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            <article className="rounded-3xl border border-[#EAF3FF] bg-[#F6F9FF] p-7">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#6538D4]">
                Our Story
              </p>
              <h2 className="mt-2 font-display text-2xl text-[#171827]">
                Started in a SoMa Garage
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#6B6E7E]">
                In 2021 we set out to eliminate the compromise between reference
                studio acoustics and serene, portable everyday hardware.
              </p>
            </article>
            <article className="rounded-3xl border border-[#EAF3FF] bg-[#F6F9FF] p-7">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#6538D4]">
                Our Mission
              </p>
              <h2 className="mt-2 font-display text-2xl text-[#171827]">
                Quiet Tools for Deep Work
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#6B6E7E]">
                Equip engineers, designers, and listeners with reliable tactile
                devices engineered to lower friction across every studio session.
              </p>
            </article>
            <article className="rounded-3xl border border-[#EAF3FF] bg-[#F6F9FF] p-7">
              <Compass className="h-5 w-5 text-[#6538D4]" />
              <h2 className="mt-2 font-display text-2xl text-[#171827]">
                Our Vision
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#6B6E7E]">
                A cohesive ecosystem of open-protocol, repairable personal
                electronics designed to outlast upgrade cycles.
              </p>
            </article>
          </div>
        </section>

        {/* Values */}
        <section className="border-t border-[#EAF3FF] bg-[#F6F9FF] py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-xl">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#6538D4]">
                Core Principles
              </p>
              <h2 className="mt-2 font-display text-3xl text-[#171827] sm:text-4xl">
                What Guides Every Revision
              </h2>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {VALUES.map(({ icon: Icon, title, desc }) => (
                <div
                  key={title}
                  className="rounded-3xl border border-[#EAF3FF] bg-white p-6"
                >
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[#EFE9FF] text-[#6538D4]">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-4 font-display text-lg text-[#171827]">
                    {title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#6B6E7E]">
                    {desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <SiteFooter compact />
    </div>
  );
}
