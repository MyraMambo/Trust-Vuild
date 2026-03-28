"use client";

import { useState } from "react";
import Image from "next/image";

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // For now, open mailto link
    const mailtoUrl = `mailto:mambomyra@gmail.com?subject=${encodeURIComponent(form.subject)}&body=${encodeURIComponent(`From: ${form.name} (${form.email})\n\n${form.message}`)}`;
    window.open(mailtoUrl, "_blank");
    setSubmitted(true);
  };

  return (
    <div>
      {/* Hero */}
      <section className="relative h-[240px] sm:h-[300px] flex items-center justify-center">
        <Image
          src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=1920&q=80"
          alt="Blueprints and planning"
          fill className="object-cover" sizes="100vw" priority
        />
        <div className="absolute inset-0 bg-accent/80" />
        <div className="relative z-10 text-center px-4">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold font-heading text-white mb-3">
            Contact <span className="text-primary">Us</span>
          </h1>
          <p className="text-white/70 text-sm sm:text-base max-w-lg mx-auto">
            Have questions? We&apos;d love to hear from you.
          </p>
        </div>
      </section>

      <section className="py-12 sm:py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 sm:gap-12">
            {/* Contact info */}
            <div className="lg:col-span-2">
              <h2 className="text-xl sm:text-2xl font-bold font-heading text-text-primary mb-4">
                Get in Touch
              </h2>
              <p className="text-text-secondary text-sm leading-relaxed mb-6">
                Whether you have a question about our platform, need help with registration,
                or want to partner with us, our team is ready to assist.
              </p>

              <div className="space-y-4">
                {[
                  {
                    icon: "M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z",
                    label: "Email",
                    value: "mambomyra@gmail.com",
                    href: "mailto:mambomyra@gmail.com",
                  },
                  {
                    icon: "M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z",
                    label: "Location",
                    value: "Douala, Cameroon",
                  },
                  {
                    icon: "M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z",
                    label: "Phone",
                    value: "+237 6XX XXX XXX",
                  },
                ].map((item) => (
                  <div key={item.label} className="flex items-start gap-3 p-4 bg-background-secondary rounded-xl border border-border-custom">
                    <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center shrink-0">
                      <svg className="w-5 h-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d={item.icon} />
                      </svg>
                    </div>
                    <div>
                      <p className="text-text-secondary text-xs uppercase tracking-wider font-medium">{item.label}</p>
                      {item.href ? (
                        <a href={item.href} className="text-text-primary text-sm font-medium hover:text-primary transition-colors">
                          {item.value}
                        </a>
                      ) : (
                        <p className="text-text-primary text-sm font-medium">{item.value}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Contact form */}
            <div className="lg:col-span-3">
              <div className="bg-white border border-border-custom rounded-2xl shadow-lg shadow-black/[0.03] p-6 sm:p-8">
                {submitted ? (
                  <div className="text-center py-8">
                    <div className="w-14 h-14 bg-success/10 rounded-full flex items-center justify-center mx-auto mb-4">
                      <svg className="w-7 h-7 text-success" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <h3 className="text-lg font-bold font-heading text-text-primary mb-2">Message Sent!</h3>
                    <p className="text-text-secondary text-sm mb-4">
                      Thank you for reaching out. We&apos;ll get back to you soon.
                    </p>
                    <button onClick={() => { setSubmitted(false); setForm({ name: "", email: "", subject: "", message: "" }); }}
                      className="text-primary text-sm font-medium hover:underline cursor-pointer">
                      Send another message
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-text-primary text-sm font-medium mb-1.5">Your Name</label>
                        <input type="text" required value={form.name}
                          onChange={(e) => setForm({ ...form, name: e.target.value })}
                          className="w-full bg-background-secondary border border-border-custom rounded-xl px-4 py-2.5 text-text-primary text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary placeholder:text-text-secondary/50"
                          placeholder="John Doe" />
                      </div>
                      <div>
                        <label className="block text-text-primary text-sm font-medium mb-1.5">Your Email</label>
                        <input type="email" required value={form.email}
                          onChange={(e) => setForm({ ...form, email: e.target.value })}
                          className="w-full bg-background-secondary border border-border-custom rounded-xl px-4 py-2.5 text-text-primary text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary placeholder:text-text-secondary/50"
                          placeholder="john@example.com" />
                      </div>
                    </div>
                    <div>
                      <label className="block text-text-primary text-sm font-medium mb-1.5">Subject</label>
                      <input type="text" required value={form.subject}
                        onChange={(e) => setForm({ ...form, subject: e.target.value })}
                        className="w-full bg-background-secondary border border-border-custom rounded-xl px-4 py-2.5 text-text-primary text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary placeholder:text-text-secondary/50"
                        placeholder="How can we help?" />
                    </div>
                    <div>
                      <label className="block text-text-primary text-sm font-medium mb-1.5">Message</label>
                      <textarea required rows={5} value={form.message}
                        onChange={(e) => setForm({ ...form, message: e.target.value })}
                        className="w-full bg-background-secondary border border-border-custom rounded-xl px-4 py-2.5 text-text-primary text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary resize-none placeholder:text-text-secondary/50"
                        placeholder="Tell us more about your inquiry..." />
                    </div>
                    <button type="submit"
                      className="bg-primary hover:bg-primary-hover text-white px-6 py-2.5 rounded-xl text-sm font-semibold cursor-pointer transition-colors shadow-sm shadow-primary/20 flex items-center gap-2">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                      </svg>
                      Send Message
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
