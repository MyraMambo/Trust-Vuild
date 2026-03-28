import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-accent text-white mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8">
          {/* Brand */}
          <div className="col-span-2 sm:col-span-2 md:col-span-1">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 bg-primary rounded-xl flex items-center justify-center">
                <svg className="w-4.5 h-4.5 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2C6.48 2 2 6.48 2 12v1h2v-1c0-1.1.2-2.15.57-3.13L6 10.3V14h2v-5l1.43-.72C10.58 7.47 11.27 7 12 7s1.42.47 2.57 1.28L16 9v5h2v-3.7l1.43-.72c.37.98.57 2.03.57 3.13v1h2v-1c0-5.52-4.48-10-10-10zM4 15v2h16v-2H4zm1 4v1c0 1.1.9 2 2 2h10c1.1 0 2-.9 2-2v-1H5z"/>
                </svg>
              </div>
              <span className="text-lg font-bold font-heading text-white">
                Trust<span className="text-primary">Build</span>
              </span>
            </div>
            <p className="text-white/60 text-xs sm:text-sm leading-relaxed max-w-[280px]">
              Connecting verified construction companies with clients across
              Cameroon. Building trust, one project at a time.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold text-xs sm:text-sm mb-3 uppercase tracking-wider">
              Quick Links
            </h3>
            <ul className="space-y-2">
              {[
                { href: "/directory", label: "Companies" },
                { href: "/about", label: "About Us" },
                { href: "/contact", label: "Contact" },
                { href: "/sign-up", label: "Register" },
              ].map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-white/60 hover:text-primary text-xs sm:text-sm transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* For Companies */}
          <div>
            <h3 className="text-white font-semibold text-xs sm:text-sm mb-3 uppercase tracking-wider">
              For Companies
            </h3>
            <ul className="space-y-2">
              {[
                { href: "/companies/register", label: "List Your Company" },
                { href: "/dashboard", label: "Dashboard" },
                { href: "/profile", label: "Your Profile" },
              ].map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-white/60 hover:text-primary text-xs sm:text-sm transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-semibold text-xs sm:text-sm mb-3 uppercase tracking-wider">
              Contact
            </h3>
            <ul className="space-y-2 text-white/60 text-xs sm:text-sm">
              <li className="flex items-center gap-2">
                <svg className="w-3.5 h-3.5 text-primary shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                Douala, Cameroon
              </li>
              <li className="flex items-center gap-2">
                <svg className="w-3.5 h-3.5 text-primary shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                mambomyra@gmail.com
              </li>
              <li className="flex items-center gap-2">
                <svg className="w-3.5 h-3.5 text-primary shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                +237 6XX XXX XXX
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 mt-8 pt-6 text-center">
          <p className="text-white/40 text-[10px] sm:text-xs">
            &copy; {new Date().getFullYear()} TrustBuild. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
