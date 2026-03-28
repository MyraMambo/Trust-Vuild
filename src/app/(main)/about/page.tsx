import Image from "next/image";

export default function AboutPage() {
  return (
    <div>
      {/* Hero */}
      <section className="relative h-[280px] sm:h-[340px] flex items-center justify-center">
        <Image
          src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=1920&q=80"
          alt="Construction team working"
          fill className="object-cover" sizes="100vw" priority
        />
        <div className="absolute inset-0 bg-accent/80" />
        <div className="relative z-10 text-center px-4">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold font-heading text-white mb-3">
            About <span className="text-primary">TrustBuild</span>
          </h1>
          <p className="text-white/70 text-sm sm:text-base max-w-lg mx-auto">
            Building trust in Cameroon&apos;s construction industry, one verified company at a time.
          </p>
        </div>
      </section>

      {/* Mission */}
      <section className="py-12 sm:py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 items-center">
            <div>
              <span className="inline-flex items-center gap-1.5 text-primary text-xs font-semibold uppercase tracking-widest mb-2">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
                Our Mission
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold font-heading text-text-primary mb-4">
                Transforming How Cameroon Builds
              </h2>
              <p className="text-text-secondary text-sm sm:text-base leading-relaxed mb-4">
                TrustBuild was created to solve a critical problem in Cameroon&apos;s construction industry:
                the lack of a reliable way to find verified, trustworthy construction companies.
              </p>
              <p className="text-text-secondary text-sm sm:text-base leading-relaxed">
                Too often, clients fall victim to unqualified contractors with no verified credentials.
                TrustBuild changes this by providing a platform where every listed company is
                admin-verified through their business license and taxpayer registration.
              </p>
            </div>
            <div className="relative h-[250px] sm:h-[320px] rounded-2xl overflow-hidden shadow-lg">
              <Image
                src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=600&q=80"
                alt="African construction site"
                fill className="object-cover" sizes="50vw"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-12 sm:py-16 bg-background-secondary">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <span className="inline-flex items-center gap-1.5 text-primary text-xs font-semibold uppercase tracking-widest">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              </svg>
              Our Values
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold font-heading text-text-primary mt-2">
              What We Stand For
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {[
              {
                title: "Trust & Transparency",
                desc: "Every company on TrustBuild is verified through official credentials. No shortcuts, no exceptions.",
                icon: "M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z",
              },
              {
                title: "Community Growth",
                desc: "We believe in empowering local construction businesses across all 10 regions of Cameroon.",
                icon: "M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z",
              },
              {
                title: "Quality Assurance",
                desc: "Our admin team carefully reviews every submission to maintain the highest standards on the platform.",
                icon: "M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z",
              },
            ].map((v) => (
              <div key={v.title} className="bg-white border border-border-custom rounded-2xl p-6 hover:shadow-lg transition-shadow">
                <div className="w-11 h-11 bg-primary/10 rounded-xl flex items-center justify-center mb-4">
                  <svg className="w-5.5 h-5.5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d={v.icon} />
                  </svg>
                </div>
                <h3 className="text-text-primary font-bold font-heading text-base mb-2">{v.title}</h3>
                <p className="text-text-secondary text-sm leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it helps */}
      <section className="py-12 sm:py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 items-center">
            <div className="relative h-[250px] sm:h-[320px] rounded-2xl overflow-hidden shadow-lg order-2 lg:order-1">
              <Image
                src="https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=600&q=80"
                alt="Construction planning"
                fill className="object-cover" sizes="50vw"
              />
            </div>
            <div className="order-1 lg:order-2">
              <span className="inline-flex items-center gap-1.5 text-primary text-xs font-semibold uppercase tracking-widest mb-2">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
                Coverage
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold font-heading text-text-primary mb-4">
                Nationwide Reach, Local Trust
              </h2>
              <div className="space-y-3">
                {[
                  "Covering all 10 regions of Cameroon",
                  "From major cities like Douala & Yaound\u00e9 to rural areas",
                  "Companies categorized by location and project type",
                  "Free for both companies and clients",
                ].map((item) => (
                  <div key={item} className="flex items-start gap-2.5">
                    <div className="w-5 h-5 bg-primary/10 rounded-full flex items-center justify-center mt-0.5 shrink-0">
                      <svg className="w-3 h-3 text-primary" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <p className="text-text-secondary text-sm">{item}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
