import {
  ChevronDown,
  Clock,
  Mail,
  MapPin,
  Phone,
  Sparkles,
} from 'lucide-react';
import { SiteHeader } from '@/components/SiteHeader';
import { SiteFooter } from '@/components/SiteFooter';
import { ContactFormClient } from '@/components/ContactFormClient';

const FAQS = [
  {
    q: 'How does the 10% memory card game discount work?',
    a: 'Click Play for 10% Off from your cart or promotional banner, match all 8 pairs of Vektor gadgets, and your VEKTOR-MEM10 code unlocks automatically at checkout.',
  },
  {
    q: 'How fast do orders ship?',
    a: 'In-stock hardware ships within 24 hours from our San Francisco warehouse via free express delivery (2–3 business days nationwide).',
  },
  {
    q: 'What does 2-Year Vektor Care cover?',
    a: 'Every Vektor Labs, ChronoPulse, and Aura Acoustics purchase includes two years of direct replacement coverage for acoustic drivers, batteries, switches, and structural frames.',
  },
  {
    q: 'Can I audition headphones at the showroom?',
    a: 'Yes — our listening room on Innovation Way is open Tuesday through Saturday with full Series 04 and Series 05 setups ready to test.',
  },
];

export default function ContactPage() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-[#171827]">
      <SiteHeader />

      <main className="flex-1">
        <section className="hero-gradient border-b border-[#EAF3FF] py-14">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#6538D4] shadow-sm">
              <Sparkles className="h-3.5 w-3.5" />
              Direct Support
            </span>
            <h1 className="mt-4 font-display text-4xl text-[#171827] sm:text-5xl">
              Contact Vektor
            </h1>
            <p className="mt-3 max-w-xl text-base text-[#6B6E7E]">
              Questions on driver specs, studio orders, or your 2-Year Vektor
              Care coverage? Reach our engineering support team directly.
            </p>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="rounded-3xl border border-[#EAF3FF] bg-white p-6 shadow-sm sm:p-8 lg:col-span-7">
              <h2 className="font-display text-2xl text-[#171827]">
                Send Us a Note
              </h2>
              <p className="mt-1 mb-6 text-sm text-[#6B6E7E]">
                Average response time is under 4 business hours.
              </p>
              <ContactFormClient />
            </div>

            <aside className="space-y-5 lg:col-span-5">
              <div className="rounded-3xl border border-[#EAF3FF] bg-[#F6F9FF] p-6">
                <h2 className="font-display text-xl text-[#171827]">
                  Contact Information
                </h2>
                <ul className="mt-4 space-y-3.5 text-sm text-[#171827]">
                  <li className="flex items-start gap-3">
                    <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white text-[#6538D4]">
                      <Mail className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="text-xs text-[#6B6E7E]">Email Support</p>
                      <p className="font-semibold">support@vektor.tech</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white text-[#6538D4]">
                      <Phone className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="text-xs text-[#6B6E7E]">Direct Line</p>
                      <p className="font-semibold tabular-nums">+1 (415) 890-4420</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white text-[#6538D4]">
                      <Clock className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="text-xs text-[#6B6E7E]">Support Hours</p>
                      <p className="font-semibold">Mon–Sat · 9:00 AM – 6:00 PM PT</p>
                    </div>
                  </li>
                </ul>
              </div>

              <div className="promo-gradient rounded-3xl p-6 text-white">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-[#BBD7FF]">
                  <MapPin className="h-3.5 w-3.5" />
                  SF Flagship Showroom
                </span>
                <h3 className="mt-3 font-display text-2xl">
                  742 Innovation Way
                </h3>
                <p className="mt-1 text-sm text-[#E2D9FF]">
                  San Francisco, CA 94107 · Listening bay &amp; tactile keyboard bar open Tue–Sat.
                </p>
              </div>
            </aside>
          </div>
        </section>

        {/* FAQ */}
        <section className="border-t border-[#EAF3FF] bg-[#F6F9FF] py-14">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <h2 className="text-center font-display text-3xl text-[#171827]">
              Frequently Asked Questions
            </h2>
            <div className="mt-8 space-y-3">
              {FAQS.map((item) => (
                <details
                  key={item.q}
                  className="group rounded-2xl border border-[#EAF3FF] bg-white px-6 py-4"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-base text-[#171827]">
                    <span>{item.q}</span>
                    <ChevronDown className="h-4 w-4 shrink-0 text-[#6538D4] transition group-open:rotate-180" />
                  </summary>
                  <p className="mt-3 text-sm leading-relaxed text-[#6B6E7E]">
                    {item.a}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>
      </main>

      <SiteFooter compact />
    </div>
  );
}
