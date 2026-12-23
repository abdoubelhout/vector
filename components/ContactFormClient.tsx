'use client';

import { useState, type FormEvent } from 'react';
import { CheckCircle2, Send } from 'lucide-react';
import { useStore } from './StoreProvider';

export function ContactFormClient() {
  const { pushToast } = useStore();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('Product & Acoustics Question');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      pushToast('Please complete all required fields.', 'warning');
      return;
    }
    setSubmitted(true);
    pushToast('Message received! Our San Francisco team will reply shortly.');
  };

  if (submitted) {
    return (
      <div className="rounded-3xl border border-[#15803D]/25 bg-[#DCFCE7] p-8 text-center">
        <CheckCircle2 className="mx-auto h-10 w-10 text-[#15803D]" />
        <h3 className="mt-3 font-display text-2xl text-[#14532D]">
          Message Sent
        </h3>
        <p className="mt-2 text-sm text-[#14532D]/90">
          Thanks, {name}. A Vektor support specialist will reply to{' '}
          <span className="font-semibold">{email}</span> within one business day.
        </p>
        <button
          type="button"
          onClick={() => {
            setSubmitted(false);
            setName('');
            setEmail('');
            setMessage('');
          }}
          className="mt-5 rounded-full bg-white px-5 py-2 text-xs font-semibold text-[#14532D] transition hover:bg-[#EAF3FF]"
        >
          Send Another Note
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1.5 block text-xs font-semibold text-[#6B6E7E]">
            Your Name
          </label>
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Alex Mercer"
            className="w-full rounded-xl border border-[#D5E0F0] bg-[#F6F9FF] px-4 py-2.5 text-sm outline-none focus:border-[#6538D4] focus:bg-white"
          />
        </div>
        <div>
          <label className="mb-1.5 block text-xs font-semibold text-[#6B6E7E]">
            Email Address
          </label>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@studio.com"
            className="w-full rounded-xl border border-[#D5E0F0] bg-[#F6F9FF] px-4 py-2.5 text-sm outline-none focus:border-[#6538D4] focus:bg-white"
          />
        </div>
      </div>

      <div>
        <label className="mb-1.5 block text-xs font-semibold text-[#6B6E7E]">
          Topic
        </label>
        <select
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          className="w-full rounded-xl border border-[#D5E0F0] bg-[#F6F9FF] px-4 py-2.5 text-sm outline-none focus:border-[#6538D4] focus:bg-white"
        >
          <option>Product &amp; Acoustics Question</option>
          <option>Order Status &amp; Shipping</option>
          <option>2-Year Vektor Care Warranty</option>
          <option>Showroom Listening Session</option>
          <option>Press &amp; Studio Partnerships</option>
        </select>
      </div>

      <div>
        <label className="mb-1.5 block text-xs font-semibold text-[#6B6E7E]">
          Message
        </label>
        <textarea
          required
          rows={5}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell us how we can help..."
          className="w-full rounded-xl border border-[#D5E0F0] bg-[#F6F9FF] px-4 py-3 text-sm outline-none focus:border-[#6538D4] focus:bg-white"
        />
      </div>

      <button
        type="submit"
        className="inline-flex items-center gap-2 rounded-full bg-[#6538D4] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#382078]"
      >
        <Send className="h-4 w-4" />
        Send Message
      </button>
    </form>
  );
}
