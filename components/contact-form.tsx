"use client";

import type { FormEvent } from "react";
import { useState, useTransition } from "react";

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const [isPending, startTransition] = useTransition();

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    // TODO: Connect this form to John's preferred email inbox, CRM, or form endpoint.
    const form = event.currentTarget;
    form.reset();

    startTransition(() => {
      setSubmitted(true);
    });
  };

  return (
    <form
      id="contact-form"
      onSubmit={handleSubmit}
      onInput={() => {
        if (submitted) {
          setSubmitted(false);
        }
      }}
      className="panel rounded-[30px] p-6 sm:p-8"
      aria-label="Contact form"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="sm:col-span-1">
          <label htmlFor="name" className="text-sm font-semibold text-ink">
            Name
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            autoComplete="name"
            placeholder="Your name"
            className="mt-2 w-full rounded-2xl border border-sand bg-white px-4 py-3 text-sm text-ink outline-none transition focus:border-teal-400 focus:ring-4 focus:ring-teal-100"
          />
        </div>
        <div className="sm:col-span-1">
          <label htmlFor="phone" className="text-sm font-semibold text-ink">
            Phone
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            required
            autoComplete="tel"
            placeholder="(813) 693-1074"
            className="mt-2 w-full rounded-2xl border border-sand bg-white px-4 py-3 text-sm text-ink outline-none transition focus:border-teal-400 focus:ring-4 focus:ring-teal-100"
          />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="email" className="text-sm font-semibold text-ink">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder="you@example.com"
            className="mt-2 w-full rounded-2xl border border-sand bg-white px-4 py-3 text-sm text-ink outline-none transition focus:border-teal-400 focus:ring-4 focus:ring-teal-100"
          />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="message" className="text-sm font-semibold text-ink">
            Message
          </label>
          <textarea
            id="message"
            name="message"
            required
            rows={6}
            placeholder="Tell John what kind of handyman help you need."
            className="mt-2 w-full rounded-[24px] border border-sand bg-white px-4 py-3 text-sm text-ink outline-none transition focus:border-teal-400 focus:ring-4 focus:ring-teal-100"
          />
        </div>
      </div>
      <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <button type="submit" className="button-primary" disabled={isPending}>
          {isPending ? "Sending..." : "Request My Free Quote"}
        </button>
        {submitted ? (
          <p className="text-sm font-medium text-teal-700">Thanks! Your message is ready to be connected to John&apos;s inbox.</p>
        ) : (
          <p className="text-sm text-slate">Fast replies and custom quotes for Tampa Bay homeowners.</p>
        )}
      </div>
    </form>
  );
}
