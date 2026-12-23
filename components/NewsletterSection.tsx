'use client';

import { useState, type FormEvent } from 'react';
import { ArrowRight, CheckCircle2, Mail } from 'lucide-react';
import { useStore } from './StoreProvider';

export function NewsletterSection() {
  const { pushToast } = useStore();
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) {
      pushToast('Please enter a valid email address.', 'warning');
      return;
    }
    setSubscribed(true);
    pushToast('Subscribed to Vektor hardware drops & studio notes.');
    setEmail('');
  };

  return (
    <section className="border-t border-[#EAF3FF] bg-[#F6F9FF] py-16 sm:py-20">
      <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EFE9FF] px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#6538D4]">
          <Mail className="h-3.5 w-3.5" />
          First Access Dispatch
        </span>
        <h2 className="mt-4 font-display text-3xl text-[#171827] sm:text-4xl">
          Get Early Access to Series 05 Drops
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-[#6B6E7E] sm:text-base">
          Firmware notes, limited anodized finishes, and private restock alerts
          sent once a month. Zero clutter.
        </p>

        {subscribed ? (
          <div className="mx-auto mt-8 inline-flex items-center gap-2 rounded-full border border-[#15803D]/25 bg-[#DCFCE7] px-6 py-3 text-sm font-medium text-[#14532D]">
            <CheckCircle2 className="h-4 w-4" />
            You&apos;re on the list — watch for our next Series 05 dispatch.
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="mx-auto mt-8 flex max-w-md flex-col gap-3 sm:flex-row"
          >
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@studio.com"
              aria-label="Email address"
              className="flex-1 rounded-full border border-[#D5E0F0] bg-white px-5 py-3 text-sm text-[#171827] placeholder-[#777B8C] outline-none transition focus:border-[#6538D4] focus:ring-2 focus:ring-[#6538D4]/15"
            />
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#6538D4] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#382078]"
            >
              Join List
              <ArrowRight className="h-4 w-4" />
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
