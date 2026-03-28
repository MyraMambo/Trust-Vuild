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
      const heroEls = heroRef.current?.querySelectorAll(".hero-anim") || [];
      gsap.fromTo(heroEls, { y: 40, opacity: 0 }, {
        y: 0, opacity: 1, duration: 0.9, stagger: 0.15, ease: "power3.out", delay: 0.2,
      });

      if (statsRef.current) {
        ScrollTrigger.create({
          trigger: statsRef.current, start: "top 85%", once: true,
          onEnter: () => {
            gsap.fromTo(statsRef.current!.querySelectorAll(".stat-item"),
              { y: 25, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, stagger: 0.08, ease: "power2.out" });
          },
        });
      }

      if (howRef.current) {
        ScrollTrigger.create({
          trigger: howRef.current, start: "top 78%", once: true,
          onEnter: () => {
            gsap.fromTo(howRef.current!.querySelectorAll(".step-card"),
              { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, stagger: 0.12, ease: "power3.out" });
          },
        });
      }

      if (showcaseRef.current) {
        gsap.fromTo(showcaseRef.current.querySelectorAll(".showcase-img"),
          { y: 50, opacity: 0, scale: 0.97 },
          { y: 0, opacity: 1, scale: 1, duration: 0.7, stagger: 0.08, ease: "power2.out",
            scrollTrigger: { trigger: showcaseRef.current, start: "top 82%" } });
        showcaseRef.current.querySelectorAll(".showcase-img").forEach((img, i) => {
          gsap.to(img, { y: -12 * (1 + (i % 3) * 0.3),
            scrollTrigger: { trigger: showcaseRef.current, start: "top bottom", end: "bottom top", scrub: 2 } });
        });
      }

      if (forWhoRef.current) {
        ScrollTrigger.create({
          trigger: forWhoRef.current, start: "top 78%", once: true,
          onEnter: () => {
            gsap.fromTo(forWhoRef.current!.querySelectorAll(".who-card"),
              { y: 35, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, stagger: 0.15, ease: "power2.out" });
          },
        });
      }

      if (regionsRef.current) {
        ScrollTrigger.create({
          trigger: regionsRef.current, start: "top 82%", once: true,
          onEnter: () => {
            gsap.fromTo(regionsRef.current!.querySelectorAll(".region-pill"),
              { scale: 0.85, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.35, stagger: 0.04, ease: "back.out(1.7)" });
          },
        });
      }

      if (ctaRef.current) {
        ScrollTrigger.create({
          trigger: ctaRef.current, start: "top 82%", once: true,
          onEnter: () => {
            gsap.fromTo(ctaRef.current!.querySelectorAll(".cta-anim"),
              { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, stagger: 0.1, ease: "power3.out" });
          },
        });
      }

      document.querySelectorAll(".sec-heading").forEach((el) => {
        gsap.fromTo(el, { y: 20, opacity: 0 }, {
          y: 0, opacity: 1, duration: 0.6, ease: "power2.out",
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
      <section className="relative min-h-[85vh] sm:min-h-[90vh] flex items-center justify-center">
        <Image
          src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1920&q=85"
          alt="Construction site with crane at sunset"
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/65 via-black/50 to-black/70 z-[1]" />

        <div ref={heroRef} className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center py-16">
          <div className="hero-anim inline-flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/20 rounded-full px-4 py-1.5 sm:px-5 sm:py-2 mb-6">
            <svg className="w-4 h-4 text-primary" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2C6.48 2 2 6.48 2 12v1h2v-1c0-1.1.2-2.15.57-3.13L6 10.3V14h2v-5l1.43-.72C10.58 7.47 11.27 7 12 7s1.42.47 2.57 1.28L16 9v5h2v-3.7l1.43-.72c.37.98.57 2.03.57 3.13v1h2v-1c0-5.52-4.48-10-10-10zM4 15v2h16v-2H4zm1 4v1c0 1.1.9 2 2 2h10c1.1 0 2-.9 2-2v-1H5z"/>
            </svg>
            <span className="text-white/90 text-xs sm:text-sm font-medium">
              #1 Trusted Construction Platform in Cameroon
            </span>
          </div>

          <h1 className="hero-anim text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-bold font-heading text-white leading-[1.1] mb-5 tracking-tight">
            Build With{" "}
            <span className="text-primary">Confidence.</span>
            <br />
            Build With{" "}
            <span className="text-primary">Trust.</span>
          </h1>

          <p className="hero-anim text-white/80 text-base sm:text-lg md:text-xl mb-8 max-w-2xl mx-auto leading-relaxed">
            Connect with admin-verified construction companies across all 10
            regions of Cameroon. Every contractor is vetted for your safety.
          </p>

          <div className="hero-anim flex flex-col sm:flex-row items-center justify-center gap-3 mb-8">
            <Link
              href="/directory"
              className="group bg-primary hover:bg-primary-hover text-white px-7 py-3 sm:px-9 sm:py-3.5 rounded-xl text-sm sm:text-base font-semibold w-full sm:w-auto shadow-lg shadow-primary/30 transition-all"
            >
              <span className="flex items-center justify-center gap-2">
                Browse Companies
                <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </span>
            </Link>
            <Link
              href="/sign-up"
              className="group bg-white/10 backdrop-blur-md hover:bg-white/20 border border-white/30 text-white px-7 py-3 sm:px-9 sm:py-3.5 rounded-xl text-sm sm:text-base font-semibold w-full sm:w-auto transition-all"
            >
              <span className="flex items-center justify-center gap-2">
                Register Your Company
                <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
              </span>
            </Link>
          </div>

          <div className="hero-anim flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-white/70 text-xs sm:text-sm">
            {[
              { icon: "M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z", label: "Admin Verified" },
              { icon: "M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z", label: "Licensed Companies" },
              { icon: "M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z", label: "100% Free" },
            ].map((t) => (
              <div key={t.label} className="flex items-center gap-1.5">
                <svg className="w-4 h-4 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d={t.icon} />
                </svg>
                {t.label}
              </div>
            ))}
          </div>
        </div>

        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-1 animate-bounce">
          <span className="text-white/40 text-[10px] uppercase tracking-widest">Scroll</span>
          <svg className="w-4 h-4 text-white/40" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </section>

      {/* ═══════════ STATS BAR ═══════════ */}
      <section className="relative z-10 bg-white">
        <div ref={statsRef} className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 -mt-12 sm:-mt-14">
          <div className="bg-white rounded-2xl shadow-xl shadow-black/5 border border-border-custom p-5 sm:p-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
              {[
                { value: "10", label: "Regions Covered", suffix: "", icon: "M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" },
                { value: "100", label: "Verified Companies", suffix: "+", icon: "M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" },
                { value: "500", label: "Happy Clients", suffix: "+", icon: "M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" },
                { value: "99", label: "Trust Score", suffix: "%", icon: "M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" },
              ].map((stat) => (
                <div key={stat.label} className="stat-item text-center">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 bg-primary/10 rounded-xl flex items-center justify-center mx-auto mb-2">
                    <svg className="w-5 h-5 sm:w-6 sm:h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d={stat.icon} />
                    </svg>
                  </div>
                  <p className="text-2xl sm:text-3xl font-bold font-heading text-primary">
                    {stat.value}<span className="text-primary/60">{stat.suffix}</span>
                  </p>
                  <p className="text-text-secondary text-xs sm:text-sm mt-0.5">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════ HOW IT WORKS ═══════════ */}
      <section className="pt-16 sm:pt-20 pb-14 sm:pb-18 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10 sm:mb-14 sec-heading">
            <span className="inline-flex items-center gap-1.5 text-primary text-xs sm:text-sm font-semibold uppercase tracking-widest">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
              Simple Process
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold font-heading text-text-primary mt-2 mb-3">
              How TrustBuild Works
            </h2>
            <p className="text-text-secondary max-w-xl mx-auto text-sm sm:text-base">
              Three simple steps to connect with verified construction professionals
            </p>
          </div>

          <div ref={howRef} className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
            {[
              {
                step: "01", title: "Register & Submit",
                desc: "Construction companies register and submit business license, taxpayer number, and company details for verification.",
                img: "https://media.istockphoto.com/id/1346006192/photo/portrait-of-a-contractor-filling-out-paperwork-at-a-construction-site.jpg?s=612x612&w=0&k=20&c=BJjbI2Qkf4ir_iGwl2XGDtTcDPmon-Ei8waRV9DRuIg=",
                icon: "M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z",
              },
              {
                step: "02", title: "Admin Verification",
                desc: "Our dedicated team reviews every submission, verifying credentials and legitimacy before any company goes live.",
                img: "https://media.istockphoto.com/id/1444189362/photo/portrait-of-male-engineer-with-hardhat-using-digital-tablet-while-working-at-construction-site.jpg?s=612x612&w=0&k=20&c=4updQvNY6koYTr-DQNGhPdMIwzXn-2EMLxEr9Msf5TM=",
                icon: "M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z",
              },
              {
                step: "03", title: "Connect & Build",
                desc: "Approved companies appear in the public directory. Clients search, browse profiles, and contact contractors directly.",
                img: "https://media.istockphoto.com/id/1430852855/photo/happy-engineer-construction-worker-or-architect-woman-feeling-proud-and-satisfied-with-career.jpg?s=612x612&w=0&k=20&c=GHed-u9xlIYefGqLp4jgiN0J5H_kvNOrUQXkL08xUoc=",
                icon: "M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z",
              },
            ].map((item) => (
              <div key={item.step} className="step-card group bg-white border border-border-custom rounded-2xl overflow-hidden hover:shadow-lg transition-shadow duration-300">
                <div className="relative h-44 sm:h-48 overflow-hidden">
                  <Image src={item.img} alt={item.title} fill className="object-cover group-hover:scale-105 transition-transform duration-700" sizes="(max-width: 768px) 100vw, 33vw" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                  <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm text-primary text-xs font-bold px-2.5 py-1 rounded-lg flex items-center gap-1.5">
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={item.icon} />
                    </svg>
                    STEP {item.step}
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="text-text-primary font-bold font-heading text-base sm:text-lg mb-1.5 group-hover:text-primary transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-text-secondary text-sm leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════ PROJECT SHOWCASE ═══════════ */}
      <section className="py-14 sm:py-18 bg-background-secondary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10 sm:mb-12 sec-heading">
            <span className="inline-flex items-center gap-1.5 text-primary text-xs sm:text-sm font-semibold uppercase tracking-widest">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              Quality Projects
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold font-heading text-text-primary mt-2 mb-3">
              Building Cameroon&apos;s Future
            </h2>
            <p className="text-text-secondary max-w-xl mx-auto text-sm sm:text-base">
              From residential homes to commercial complexes, our verified companies deliver excellence
            </p>
          </div>

          <div ref={showcaseRef} className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
            {[
              { src: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=600&q=80", alt: "African construction project", span: "col-span-2 row-span-2 h-[280px] sm:h-[380px]" },
              { src: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=400&q=80", alt: "Workers on site", span: "h-[130px] sm:h-[180px]" },
              { src: "https://images.unsplash.com/photo-1621905252507-b35492cc74b4?w=400&q=80", alt: "Infrastructure project", span: "h-[130px] sm:h-[180px]" },
              { src: "https://images.unsplash.com/photo-1517089596392-fb9a9033e05b?w=400&q=80", alt: "Building foundation", span: "h-[130px] sm:h-[180px]" },
              { src: "https://images.unsplash.com/photo-1565008447742-97f6f38c985c?w=400&q=80", alt: "Modern architecture", span: "h-[130px] sm:h-[180px]" },
            ].map((img, i) => (
              <div key={i} className={`showcase-img relative ${img.span} rounded-xl sm:rounded-2xl overflow-hidden group cursor-pointer shadow-md`}>
                <Image src={img.src} alt={img.alt} fill className="object-cover group-hover:scale-110 transition-transform duration-700" sizes={i === 0 ? "50vw" : "25vw"} />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="absolute bottom-3 left-3 right-3 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                  <p className="text-white text-xs sm:text-sm font-medium">{img.alt}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════ FOR WHO ═══════════ */}
      <section className="py-14 sm:py-18 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10 sm:mb-12 sec-heading">
            <span className="inline-flex items-center gap-1.5 text-primary text-xs sm:text-sm font-semibold uppercase tracking-widest">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
              </svg>
              Who Is It For
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold font-heading text-text-primary mt-2 mb-3">
              Built for Everyone in Construction
            </h2>
          </div>

          <div ref={forWhoRef} className="grid grid-cols-1 lg:grid-cols-2 gap-5 sm:gap-6">
            {/* For Companies */}
            <div className="who-card group bg-white border border-border-custom rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow duration-500">
              <div className="relative h-48 sm:h-56 overflow-hidden">
                <Image src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=600&q=80" alt="Construction team at work" fill className="object-cover group-hover:scale-105 transition-transform duration-700" sizes="50vw" />
                <div className="absolute inset-0 bg-gradient-to-t from-white via-white/40 to-transparent" />
                <div className="absolute top-3 left-3 bg-primary text-white text-[10px] sm:text-xs font-bold px-2.5 py-1 rounded-full shadow-lg flex items-center gap-1">
                  <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                  </svg>
                  FOR COMPANIES
                </div>
              </div>
              <div className="p-5 sm:p-6 -mt-4 relative">
                <h3 className="text-lg sm:text-xl font-bold font-heading text-text-primary mb-3">Construction Companies</h3>
                <ul className="space-y-2.5 text-text-secondary text-sm mb-5">
                  {["Showcase your portfolio and past projects", "Get discovered by clients across Cameroon", "Build credibility through verified credentials", "Upload project gallery images"].map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <div className="w-4.5 h-4.5 bg-primary/10 rounded-full flex items-center justify-center mt-0.5 shrink-0">
                        <svg className="w-2.5 h-2.5 text-primary" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                      </div>
                      {item}
                    </li>
                  ))}
                </ul>
                <Link href="/companies/register" className="group/btn inline-flex items-center gap-2 bg-primary hover:bg-primary-hover text-white px-5 py-2.5 rounded-xl text-sm font-semibold transition-all shadow-md shadow-primary/20">
                  Register Your Company
                  <svg className="w-3.5 h-3.5 group-hover/btn:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </Link>
              </div>
            </div>

            {/* For Clients */}
            <div className="who-card group bg-white border border-border-custom rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow duration-500">
              <div className="relative h-48 sm:h-56 overflow-hidden">
                <Image src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600&q=80" alt="Beautiful finished building" fill className="object-cover group-hover:scale-105 transition-transform duration-700" sizes="50vw" />
                <div className="absolute inset-0 bg-gradient-to-t from-white via-white/40 to-transparent" />
                <div className="absolute top-3 left-3 bg-accent text-white text-[10px] sm:text-xs font-bold px-2.5 py-1 rounded-full shadow-lg flex items-center gap-1">
                  <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  FOR CLIENTS
                </div>
              </div>
              <div className="p-5 sm:p-6 -mt-4 relative">
                <h3 className="text-lg sm:text-xl font-bold font-heading text-text-primary mb-3">Individuals & Businesses</h3>
                <ul className="space-y-2.5 text-text-secondary text-sm mb-5">
                  {["Browse a curated directory of verified contractors", "Search by company name, city, or region", "View full profiles, gallery, and credentials", "Contact companies directly via email or phone"].map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <div className="w-4.5 h-4.5 bg-accent/10 rounded-full flex items-center justify-center mt-0.5 shrink-0">
                        <svg className="w-2.5 h-2.5 text-accent" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                      </div>
                      {item}
                    </li>
                  ))}
                </ul>
                <Link href="/directory" className="group/btn inline-flex items-center gap-2 bg-accent hover:bg-accent/90 text-white px-5 py-2.5 rounded-xl text-sm font-semibold transition-all shadow-md shadow-accent/20">
                  Browse Companies
                  <svg className="w-3.5 h-3.5 group-hover/btn:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════ REGIONS ═══════════ */}
      <section className="py-14 sm:py-18 bg-background-secondary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 sm:gap-14 items-center">
            <div className="sec-heading">
              <span className="inline-flex items-center gap-1.5 text-primary text-xs sm:text-sm font-semibold uppercase tracking-widest">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                Nationwide Coverage
              </span>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold font-heading text-text-primary mt-2 mb-3">
                Covering All 10 Regions of Cameroon
              </h2>
              <p className="text-text-secondary text-sm sm:text-base mb-6 leading-relaxed">
                From the bustling cities of Douala and Yaound&eacute; to the highlands of
                the West and Northwest, TrustBuild connects you with verified
                construction professionals everywhere.
              </p>
              <div className="relative h-[200px] sm:h-[260px] rounded-2xl overflow-hidden shadow-lg">
                <Image src="https://images.unsplash.com/photo-1590674899484-d5640e854abe?w=600&q=80" alt="Cameroon cityscape" fill className="object-cover" sizes="50vw" />
              </div>
            </div>

            <div ref={regionsRef}>
              <div className="flex flex-wrap gap-2.5">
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
                    className="region-pill group bg-white border border-border-custom rounded-xl px-4 py-3 sm:px-5 sm:py-3.5 hover:border-primary hover:shadow-md transition-all duration-300"
                  >
                    <p className="text-text-primary font-semibold text-xs sm:text-sm group-hover:text-primary transition-colors flex items-center gap-1.5">
                      <svg className="w-3 h-3 text-text-secondary group-hover:text-primary transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      </svg>
                      {region.name}
                    </p>
                    <p className="text-text-secondary text-[10px] sm:text-xs mt-0.5 ml-4.5">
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
      <section className="relative py-16 sm:py-20 overflow-hidden">
        <Image src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=1920&q=80" alt="Architectural blueprints" fill className="object-cover" sizes="100vw" />
        <div className="absolute inset-0 bg-accent/88" />

        <div ref={ctaRef} className="relative z-10 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="cta-anim inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-3 py-1 sm:px-4 sm:py-1.5 mb-5">
            <svg className="w-3.5 h-3.5 text-primary" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z" clipRule="evenodd" />
            </svg>
            <span className="text-white/90 text-xs sm:text-sm font-medium">Get Started Today</span>
          </div>

          <h2 className="cta-anim text-3xl sm:text-4xl md:text-5xl font-bold font-heading text-white mb-4 leading-tight">
            Ready to <span className="text-primary">Build Trust</span>?
          </h2>

          <p className="cta-anim text-white/80 text-sm sm:text-lg mb-8 max-w-2xl mx-auto leading-relaxed">
            Whether you&apos;re a construction company looking for clients or a client
            searching for reliable contractors, TrustBuild is your platform.
          </p>

          <div className="cta-anim flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link href="/sign-up" className="group bg-primary hover:bg-primary-hover text-white px-7 py-3 sm:px-9 sm:py-3.5 rounded-xl text-sm sm:text-base font-semibold w-full sm:w-auto shadow-lg shadow-primary/30 transition-all">
              <span className="flex items-center justify-center gap-2">
                Get Started Free
                <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </span>
            </Link>
            <Link href="/directory" className="group bg-white/10 backdrop-blur-sm hover:bg-white/20 border border-white/30 text-white px-7 py-3 sm:px-9 sm:py-3.5 rounded-xl text-sm sm:text-base font-semibold w-full sm:w-auto transition-all">
              <span className="flex items-center justify-center gap-2">
                Explore Companies
                <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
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
