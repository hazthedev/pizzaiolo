import { useState } from 'react';
import { motion } from 'framer-motion';

export default function ContactForm() {
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus('submitting');

    const form = e.currentTarget;
    const data = new FormData(form);

    try {
      const response = await fetch(`https://formspree.io/f/${import.meta.env.PUBLIC_FORMSPREE_ID || 'YOUR_FORM_ID'}`, {
        method: 'POST',
        body: data,
        headers: {
          Accept: 'application/json',
        },
      });

      if (response.ok) {
        setStatus('success');
        form.reset();
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  };

  return (
    <motion.form
      onSubmit={handleSubmit}
      className="mx-auto max-w-xl space-y-6"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
    >
      <div>
        <label htmlFor="name" className="block font-mono text-xs uppercase tracking-wider text-stone-grey">
          Name
        </label>
        <input
          type="text"
          id="name"
          name="name"
          required
          className="mt-2 block w-full border-b border-stone-grey/30 bg-transparent px-0 py-3 font-body text-flour-cream placeholder-stone-grey/50 focus:border-ember-orange focus:outline-none"
          placeholder="Your name"
        />
      </div>

      <div>
        <label htmlFor="contact" className="block font-mono text-xs uppercase tracking-wider text-stone-grey">
          Phone or Email
        </label>
        <input
          type="text"
          id="contact"
          name="contact"
          required
          className="mt-2 block w-full border-b border-stone-grey/30 bg-transparent px-0 py-3 font-body text-flour-cream placeholder-stone-grey/50 focus:border-ember-orange focus:outline-none"
          placeholder="How can we reach you?"
        />
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="date" className="block font-mono text-xs uppercase tracking-wider text-stone-grey">
            Reservation Date (optional)
          </label>
          <input
            type="date"
            id="date"
            name="date"
            className="mt-2 block w-full border-b border-stone-grey/30 bg-transparent px-0 py-3 font-body text-flour-cream placeholder-stone-grey/50 focus:border-ember-orange focus:outline-none"
          />
        </div>
        <div>
          <label htmlFor="time" className="block font-mono text-xs uppercase tracking-wider text-stone-grey">
            Time (optional)
          </label>
          <input
            type="time"
            id="time"
            name="time"
            className="mt-2 block w-full border-b border-stone-grey/30 bg-transparent px-0 py-3 font-body text-flour-cream placeholder-stone-grey/50 focus:border-ember-orange focus:outline-none"
          />
        </div>
      </div>

      <div>
        <label htmlFor="message" className="block font-mono text-xs uppercase tracking-wider text-stone-grey">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          rows={4}
          required
          className="mt-2 block w-full border-b border-stone-grey/30 bg-transparent px-0 py-3 font-body text-flour-cream placeholder-stone-grey/50 focus:border-ember-orange focus:outline-none"
          placeholder="Pre-orders, reservations, or just to ask what's good tonight."
        />
      </div>

      <button
        type="submit"
        disabled={status === 'submitting'}
        className="w-full bg-ember-orange py-4 font-body text-base font-semibold uppercase tracking-wider text-charred-black transition-colors hover:bg-tomato-red disabled:opacity-50"
      >
        {status === 'submitting' ? 'Sending...' : 'Send Message'}
      </button>

      {status === 'success' && (
        <p className="text-center font-body text-sm text-olive-green">
          Message sent. We'll get back to you soon.
        </p>
      )}
      {status === 'error' && (
        <p className="text-center font-body text-sm text-tomato-red">
          Something went wrong. Please try again or WhatsApp us directly.
        </p>
      )}
    </motion.form>
  );
}
