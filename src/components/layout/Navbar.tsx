"use client";

import Link from "next/link";
import { useUser, SignOutButton } from "@clerk/nextjs";
import { useState } from "react";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const { isSignedIn, user } = useUser();
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/directory", label: "Companies" },
    { href: "/about", label: "About Us" },
    { href: "/contact", label: "Contact" },
  ];

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  return (
    <nav className="bg-white/90 backdrop-blur-lg border-b border-border-custom sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5">
            <div className="w-9 h-9 bg-primary rounded-xl flex items-center justify-center shadow-md shadow-primary/20">
              {/* Hard hat / construction icon */}
              <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2C6.48 2 2 6.48 2 12v1h2v-1c0-1.1.2-2.15.57-3.13L6 10.3V14h2v-5l1.43-.72C10.58 7.47 11.27 7 12 7s1.42.47 2.57 1.28L16 9v5h2v-3.7l1.43-.72c.37.98.57 2.03.57 3.13v1h2v-1c0-5.52-4.48-10-10-10zM4 15v2h16v-2H4zm1 4v1c0 1.1.9 2 2 2h10c1.1 0 2-.9 2-2v-1H5z"/>
              </svg>
            </div>
            <span className="text-xl font-bold font-heading tracking-tight text-text-primary">
              Trust<span className="text-primary">Build</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-colors ${
                  isActive(link.href)
                    ? "text-primary bg-primary/5"
                    : "text-text-secondary hover:text-text-primary hover:bg-gray-50"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Auth Buttons */}
          <div className="hidden md:flex items-center gap-2.5">
            {isSignedIn ? (
              <div className="flex items-center gap-2.5">
                <Link
                  href="/dashboard"
                  className="text-text-secondary hover:text-text-primary text-sm font-medium px-3 py-2 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Dashboard
                </Link>
                <Link
                  href="/profile"
                  className="flex items-center gap-2 text-text-secondary hover:text-text-primary text-sm group"
                >
                  <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-xs font-semibold text-primary border border-primary/20 group-hover:border-primary/40 transition-colors">
                    {user?.firstName?.[0]}
                    {user?.lastName?.[0]}
                  </div>
                </Link>
                <SignOutButton>
                  <button className="text-text-secondary hover:text-danger text-sm font-medium cursor-pointer px-2 py-1">
                    <svg className="w-4.5 h-4.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                    </svg>
                  </button>
                </SignOutButton>
              </div>
            ) : (
              <>
                <Link
                  href="/sign-in"
                  className="text-text-secondary hover:text-text-primary text-sm font-medium px-3 py-2"
                >
                  Sign In
                </Link>
                <Link
                  href="/sign-up"
                  className="bg-primary hover:bg-primary-hover text-white px-5 py-2 rounded-lg text-sm font-semibold shadow-sm shadow-primary/20 transition-all"
                >
                  Get Started
                </Link>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden text-text-secondary hover:text-text-primary cursor-pointer p-1"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {mobileOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileOpen && (
          <div className="md:hidden pb-4 pt-2 space-y-1 border-t border-border-custom">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`block py-2.5 px-3 rounded-lg text-sm font-medium ${
                  isActive(link.href)
                    ? "text-primary bg-primary/5"
                    : "text-text-secondary hover:text-text-primary"
                }`}
                onClick={() => setMobileOpen(false)}
              >
                {link.label}
              </Link>
            ))}

            <div className="border-t border-border-custom my-2 pt-2">
              {isSignedIn ? (
                <>
                  <Link href="/dashboard" className="block py-2.5 px-3 rounded-lg text-text-secondary hover:text-text-primary text-sm font-medium" onClick={() => setMobileOpen(false)}>
                    Dashboard
                  </Link>
                  <Link href="/profile" className="block py-2.5 px-3 rounded-lg text-text-secondary hover:text-text-primary text-sm font-medium" onClick={() => setMobileOpen(false)}>
                    Profile
                  </Link>
                  <SignOutButton>
                    <button className="block w-full text-left py-2.5 px-3 text-danger text-sm font-medium cursor-pointer">
                      Sign Out
                    </button>
                  </SignOutButton>
                </>
              ) : (
                <div className="flex gap-2 px-3 pt-1">
                  <Link href="/sign-in" className="flex-1 text-center py-2.5 border border-border-custom rounded-lg text-text-secondary text-sm font-medium" onClick={() => setMobileOpen(false)}>
                    Sign In
                  </Link>
                  <Link href="/sign-up" className="flex-1 text-center py-2.5 bg-primary text-white rounded-lg text-sm font-medium" onClick={() => setMobileOpen(false)}>
                    Get Started
                  </Link>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
