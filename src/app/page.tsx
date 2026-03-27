"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

gsap.registerPlugin(ScrollTrigger);

export default function HomePage() {
  const heroRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);
  const howRef = useRef<HTMLDivElement>(null);
  const showcaseRef = useRef<HTMLDivElement>(null);
  const forWhoRef = useRef<HTMLDivElement>(null);
  const regionsRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // ── Hero entrance ──
      const heroEls = heroRef.current?.querySelectorAll(".hero-anim") || [];
      gsap.fromTo(heroEls, { y: 50, opacity: 0 }, {
        y: 0, opacity: 1, duration: 1, stagger: 0.18, ease: "power3.out", delay: 0.2,
      });

      // ── Stats ──
      if (statsRef.current) {
        ScrollTrigger.create({
          trigger: statsRef.current,
          start: "top 85%",
          once: true,
          onEnter: () => {
            gsap.fromTo(
              statsRef.current!.querySelectorAll(".stat-item"),
              { y: 30, opacity: 0 },
              { y: 0, opacity: 1, duration: 0.6, stagger: 0.1, ease: "power2.out" }
            );
          },
        });
      }

      // ── How it works ──
      if (howRef.current) {
        ScrollTrigger.create({
          trigger: howRef.current,
          start: "top 75%",
          once: true,
          onEnter: () => {
            gsap.fromTo(
              howRef.current!.querySelectorAll(".step-card"),
              { y: 50, opacity: 0 },
              { y: 0, opacity: 1, duration: 0.7, stagger: 0.15, ease: "power3.out" }
            );
          },
        });
      }

      // ── Showcase gallery ──
      if (showcaseRef.current) {
        gsap.fromTo(
          showcaseRef.current.querySelectorAll(".showcase-img"),
          { y: 60, opacity: 0, scale: 0.97 },
          {
            y: 0, opacity: 1, scale: 1, duration: 0.8, stagger: 0.1, ease: "power2.out",
            scrollTrigger: { trigger: showcaseRef.current, start: "top 80%" },
          }
        );
        // Parallax drift
        showcaseRef.current.querySelectorAll(".showcase-img").forEach((img, i) => {
          gsap.to(img, {
            y: -15 * (1 + (i % 3) * 0.4),
            scrollTrigger: { trigger: showcaseRef.current, start: "top bottom", end: "bottom top", scrub: 2 },
          });
        });
      }

      // ── For who cards ──
      if (forWhoRef.current) {
        ScrollTrigger.create({
          trigger: forWhoRef.current,
          start: "top 75%",
          once: true,
          onEnter: () => {
            gsap.fromTo(
              forWhoRef.current!.querySelectorAll(".who-card"),
              { y: 40, opacity: 0 },
              { y: 0, opacity: 1, duration: 0.8, stagger: 0.2, ease: "power2.out" }
            );
          },
        });
      }

      // ── Region pills ──
      if (regionsRef.current) {
        ScrollTrigger.create({
          trigger: regionsRef.current,
          start: "top 80%",
          once: true,
          onEnter: () => {
            gsap.fromTo(
              regionsRef.current!.querySelectorAll(".region-pill"),
              { scale: 0.85, opacity: 0 },
              { scale: 1, opacity: 1, duration: 0.4, stagger: 0.05, ease: "back.out(1.7)" }
            );
          },
        });
      }

      // ── CTA ──
      if (ctaRef.current) {
        ScrollTrigger.create({
          trigger: ctaRef.current,
          start: "top 80%",
          once: true,
          onEnter: () => {
            gsap.fromTo(
              ctaRef.current!.querySelectorAll(".cta-anim"),
              { y: 35, opacity: 0 },
              { y: 0, opacity: 1, duration: 0.8, stagger: 0.12, ease: "power3.out" }
            );
          },
        });
      }

      // ── Section headings ──
      document.querySelectorAll(".sec-heading").forEach((el) => {
        gsap.fromTo(el, { y: 25, opacity: 0 }, {
          y: 0, opacity: 1, duration: 0.7, ease: "power2.out",
          scrollTrigger: { trigger: el, start: "top 88%" },
        });
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <div className="min-h-screen flex flex-col overflow-x-hidden bg-white">
      <Navbar />

      {/* ═══════════ HERO ═══════════ */}
      <section className="relative min-h-[92vh] flex items-center justify-center">
        {/* Full background image */}
        <Image
          src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1920&q=85"
          alt="Construction site with crane at sunset"
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        {/* Dark overlay for text readability */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/50 to-black/70 z-[1]" />

        {/* Centered content */}
        <div ref={heroRef} className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="hero-anim inline-flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/20 rounded-full px-5 py-2 mb-8">
            <span className="w-2 h-2 bg-primary rounded-full animate-pulse" />
            <span className="text-white/90 text-sm font-medium">
              #1 Trusted Construction Platform in Cameroon
            </span>
          </div>

          <h1 className="hero-anim text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-[1.08] mb-6 tracking-tight">
            Build With{" "}
            <span className="text-primary">Confidence.</span>
            <br />
            Build With{" "}
            <span className="text-primary">Trust.</span>
          </h1>

          <p className="hero-anim text-white/80 text-lg sm:text-xl md:text-2xl mb-10 max-w-2xl mx-auto leading-relaxed font-light">
            Connect with admin-verified construction companies across all 10
            regions of Cameroon. Every contractor is vetted for your safety.
          </p>

          <div className="hero-anim flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
            <Link
              href="/directory"
              className="group bg-primary hover:bg-primary-hover text-white px-10 py-4 rounded-xl text-base font-semibold w-full sm:w-auto shadow-lg shadow-primary/30 transition-all"
            >
              <span className="flex items-center justify-center gap-2">
                Browse Directory
                <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </span>
            </Link>
            <Link
              href="/sign-up"
              className="group bg-white/10 backdrop-blur-md hover:bg-white/20 border border-white/30 text-white px-10 py-4 rounded-xl text-base font-semibold w-full sm:w-auto transition-all"
            >
              <span className="flex items-center justify-center gap-2">
                Register Your Company
                <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
              </span>
            </Link>
          </div>

          {/* Trust indicators */}
          <div className="hero-anim flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-white/70 text-sm">
            {["Admin Verified", "Licensed Companies", "100% Free"].map((t) => (
              <div key={t} className="flex items-center gap-2">
                <svg className="w-4 h-4 text-primary" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
                {t}
              </div>
            ))}
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 animate-bounce">
          <span className="text-white/50 text-xs uppercase tracking-widest">Scroll</span>
          <svg className="w-5 h-5 text-white/50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </section>

      {/* ═══════════ STATS BAR ═══════════ */}
      <section className="relative z-10 bg-white">
        <div ref={statsRef} className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 -mt-16">
          <div className="bg-white rounded-2xl shadow-xl shadow-black/5 border border-border-custom p-8 sm:p-10">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {[
                { value: "10", label: "Regions Covered", suffix: "" },
                { value: "100", label: "Verified Companies", suffix: "+" },
                { value: "500", label: "Happy Clients", suffix: "+" },
                { value: "99", label: "Trust Score", suffix: "%" },
              ].map((stat) => (
                <div key={stat.label} className="stat-item text-center">
                  <p className="text-3xl sm:text-4xl font-bold text-primary">
                    {stat.value}
                    <span className="text-primary/60">{stat.suffix}</span>
                  </p>
                  <p className="text-text-secondary text-sm mt-1">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════ HOW IT WORKS ═══════════ */}
      <section className="pt-28 pb-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 sec-heading">
            <span className="text-primary text-sm font-semibold uppercase tracking-widest">
              Simple Process
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-text-primary mt-3 mb-4">
              How TrustBuild Works
            </h2>
            <p className="text-text-secondary max-w-xl mx-auto text-lg">
              Three simple steps to connect with verified construction professionals
            </p>
          </div>

          <div ref={howRef} className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                step: "01",
                title: "Register & Submit",
                desc: "Construction companies register and submit business license, taxpayer number, and company details for verification.",
                img: "https://images.unsplash.com/photo-1664575602554-2087b04935a5?w=500&q=80",
                color: "bg-primary",
              },
              {
                step: "02",
                title: "Admin Verification",
                desc: "Our dedicated team reviews every submission, verifying credentials and legitimacy before any company goes live.",
                img: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=500&q=80",
                color: "bg-accent",
              },
              {
                step: "03",
                title: "Connect & Build",
                desc: "Approved companies appear in the public directory. Clients search, browse profiles, and contact contractors directly.",
                img: "https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=500&q=80",
                color: "bg-success",
              },
            ].map((item) => (
              <div key={item.step} className="step-card group">
                <div className="relative h-52 rounded-2xl overflow-hidden mb-5">
                  <Image
                    src={item.img}
                    alt={item.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                  <div className={`absolute top-4 left-4 ${item.color} text-white text-xs font-bold px-3 py-1.5 rounded-full`}>
                    STEP {item.step}
                  </div>
                </div>
                <h3 className="text-text-primary font-bold text-lg mb-2 group-hover:text-primary transition-colors">
                  {item.title}
                </h3>
                <p className="text-text-secondary text-sm leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════ PROJECT SHOWCASE ═══════════ */}
      <section className="py-24 bg-background-secondary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 sec-heading">
            <span className="text-primary text-sm font-semibold uppercase tracking-widest">
              Quality Projects
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-text-primary mt-3 mb-4">
              Building Cameroon&apos;s Future
            </h2>
            <p className="text-text-secondary max-w-xl mx-auto text-lg">
              From residential homes to commercial complexes, our verified companies deliver excellence
            </p>
          </div>

          <div ref={showcaseRef} className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { src: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=600&q=80", alt: "Modern commercial building", span: "col-span-2 row-span-2 h-[420px]" },
              { src: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=400&q=80", alt: "Residential construction", span: "h-[200px]" },
              { src: "https://images.unsplash.com/photo-1621905252507-b35492cc74b4?w=400&q=80", alt: "Infrastructure project", span: "h-[200px]" },
              { src: "https://images.unsplash.com/photo-1517089596392-fb9a9033e05b?w=400&q=80", alt: "Building foundation work", span: "h-[200px]" },
              { src: "https://images.unsplash.com/photo-1565008447742-97f6f38c985c?w=400&q=80", alt: "Modern architecture", span: "h-[200px]" },
            ].map((img, i) => (
              <div
                key={i}
                className={`showcase-img relative ${img.span} rounded-2xl overflow-hidden group cursor-pointer shadow-md`}
              >
                <Image src={img.src} alt={img.alt} fill className="object-cover group-hover:scale-110 transition-transform duration-700" sizes={i === 0 ? "50vw" : "25vw"} />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="absolute bottom-4 left-4 right-4 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                  <p className="text-white text-sm font-medium">{img.alt}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════ FOR WHO ═══════════ */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 sec-heading">
            <span className="text-primary text-sm font-semibold uppercase tracking-widest">
              Who Is It For
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-text-primary mt-3 mb-4">
              Built for Everyone in Construction
            </h2>
          </div>

          <div ref={forWhoRef} className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* For Companies */}
            <div className="who-card group bg-white border border-border-custom rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow duration-500">
              <div className="relative h-60 overflow-hidden">
                <Image
                  src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=600&q=80"
                  alt="Construction team at work"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                  sizes="50vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-white via-white/40 to-transparent" />
                <div className="absolute top-4 left-4 bg-primary text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-lg">
                  FOR COMPANIES
                </div>
              </div>
              <div className="p-8 -mt-6 relative">
                <h3 className="text-xl font-bold text-text-primary mb-4">
                  Construction Companies
                </h3>
                <ul className="space-y-3 text-text-secondary text-sm mb-6">
                  {[
                    "Showcase your portfolio and past projects",
                    "Get discovered by clients across Cameroon",
                    "Build credibility through verified credentials",
                    "Upload project gallery images",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <div className="w-5 h-5 bg-primary/10 rounded-full flex items-center justify-center mt-0.5 shrink-0">
                        <svg className="w-3 h-3 text-primary" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                      </div>
                      {item}
                    </li>
                  ))}
                </ul>
                <Link
                  href="/companies/register"
                  className="group/btn inline-flex items-center gap-2 bg-primary hover:bg-primary-hover text-white px-6 py-3 rounded-xl text-sm font-semibold transition-all shadow-md shadow-primary/20"
                >
                  Register Your Company
                  <svg className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </Link>
              </div>
            </div>

            {/* For Clients */}
            <div className="who-card group bg-white border border-border-custom rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow duration-500">
              <div className="relative h-60 overflow-hidden">
                <Image
                  src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600&q=80"
                  alt="Beautiful finished building"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                  sizes="50vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-white via-white/40 to-transparent" />
                <div className="absolute top-4 left-4 bg-accent text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-lg">
                  FOR CLIENTS
                </div>
              </div>
              <div className="p-8 -mt-6 relative">
                <h3 className="text-xl font-bold text-text-primary mb-4">
                  Individuals & Businesses
                </h3>
                <ul className="space-y-3 text-text-secondary text-sm mb-6">
                  {[
                    "Browse a curated directory of verified contractors",
                    "Search by company name, city, or region",
                    "View full profiles, gallery, and credentials",
                    "Contact companies directly via email or phone",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <div className="w-5 h-5 bg-accent/10 rounded-full flex items-center justify-center mt-0.5 shrink-0">
                        <svg className="w-3 h-3 text-accent" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                      </div>
                      {item}
                    </li>
                  ))}
                </ul>
                <Link
                  href="/directory"
                  className="group/btn inline-flex items-center gap-2 bg-accent hover:bg-accent/90 text-white px-6 py-3 rounded-xl text-sm font-semibold transition-all shadow-md shadow-accent/20"
                >
                  Browse Directory
                  <svg className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════ REGIONS ═══════════ */}
      <section className="py-24 bg-background-secondary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="sec-heading">
              <span className="text-primary text-sm font-semibold uppercase tracking-widest">
                Nationwide Coverage
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-text-primary mt-3 mb-4">
                Covering All 10 Regions of Cameroon
              </h2>
              <p className="text-text-secondary text-lg mb-8 leading-relaxed">
                From the bustling cities of Douala and Yaound&eacute; to the highlands of
                the West and Northwest, TrustBuild connects you with verified
                construction professionals everywhere.
              </p>
              <div className="relative h-[300px] rounded-2xl overflow-hidden shadow-lg">
                <Image
                  src="https://images.unsplash.com/photo-1590674899484-d5640e854abe?w=600&q=80"
                  alt="Cameroon cityscape"
                  fill
                  className="object-cover"
                  sizes="50vw"
                />
              </div>
            </div>

            <div ref={regionsRef}>
              <div className="flex flex-wrap gap-3">
                {[
                  { name: "Adamawa", count: "12+" },
                  { name: "Centre", count: "28+" },
                  { name: "East", count: "8+" },
                  { name: "Far North", count: "10+" },
                  { name: "Littoral", count: "35+" },
                  { name: "North", count: "9+" },
                  { name: "Northwest", count: "15+" },
                  { name: "South", count: "11+" },
                  { name: "Southwest", count: "18+" },
                  { name: "West", count: "20+" },
                ].map((region) => (
                  <Link
                    key={region.name}
                    href={`/directory?region=${encodeURIComponent(region.name)}`}
                    className="region-pill group bg-white border border-border-custom rounded-2xl px-6 py-4 hover:border-primary hover:shadow-md transition-all duration-300"
                  >
                    <p className="text-text-primary font-semibold text-sm group-hover:text-primary transition-colors">
                      {region.name}
                    </p>
                    <p className="text-text-secondary text-xs mt-0.5">
                      {region.count} companies
                    </p>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════ CTA ═══════════ */}
      <section className="relative py-28 overflow-hidden">
        {/* Background image */}
        <Image
          src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=1920&q=80"
          alt="Architectural blueprints"
          fill
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-accent/85" />

        <div ref={ctaRef} className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="cta-anim inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-1.5 mb-6">
            <svg className="w-4 h-4 text-primary" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z" clipRule="evenodd" />
            </svg>
            <span className="text-white/90 text-sm font-medium">Get Started Today</span>
          </div>

          <h2 className="cta-anim text-4xl sm:text-5xl font-bold text-white mb-6 leading-tight">
            Ready to{" "}
            <span className="text-primary">Build Trust</span>?
          </h2>

          <p className="cta-anim text-white/80 text-lg sm:text-xl mb-10 max-w-2xl mx-auto leading-relaxed">
            Whether you&apos;re a construction company looking for clients or a client
            searching for reliable contractors, TrustBuild is your platform.
          </p>

          <div className="cta-anim flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/sign-up"
              className="group bg-primary hover:bg-primary-hover text-white px-10 py-4 rounded-xl text-base font-semibold w-full sm:w-auto shadow-lg shadow-primary/30 transition-all"
            >
              <span className="flex items-center justify-center gap-2">
                Get Started Free
                <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </span>
            </Link>
            <Link
              href="/directory"
              className="group bg-white/10 backdrop-blur-sm hover:bg-white/20 border border-white/30 text-white px-10 py-4 rounded-xl text-base font-semibold w-full sm:w-auto transition-all"
            >
              <span className="flex items-center justify-center gap-2">
                Explore Directory
                <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </span>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
