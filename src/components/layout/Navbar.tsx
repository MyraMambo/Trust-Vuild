"use client";

import Link from "next/link";
import { useUser, SignOutButton } from "@clerk/nextjs";
import { useState } from "react";

export default function Navbar() {
  const { isSignedIn, user } = useUser();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav className="bg-white/80 backdrop-blur-md border-b border-border-custom sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">TB</span>
            </div>
            <span className="text-xl font-bold text-text-primary">
              Trust<span className="text-primary">Build</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-6">
            <Link
              href="/directory"
              className="text-text-secondary hover:text-text-primary text-sm font-medium"
            >
              Directory
            </Link>
            {isSignedIn && (
              <>
                <Link
                  href="/dashboard"
                  className="text-text-secondary hover:text-text-primary text-sm font-medium"
                >
                  Dashboard
                </Link>
                <Link
                  href="/companies/register"
                  className="text-text-secondary hover:text-text-primary text-sm font-medium"
                >
                  Register Company
                </Link>
              </>
            )}
          </div>

          {/* Auth Buttons */}
          <div className="hidden md:flex items-center gap-3">
            {isSignedIn ? (
              <div className="flex items-center gap-3">
                <Link
                  href="/profile"
                  className="flex items-center gap-2 text-text-secondary hover:text-text-primary text-sm"
                >
                  <div className="w-8 h-8 rounded-full bg-surface flex items-center justify-center text-xs font-medium text-primary border border-border-custom">
                    {user?.firstName?.[0]}
                    {user?.lastName?.[0]}
                  </div>
                  <span>{user?.firstName}</span>
                </Link>
                <SignOutButton>
                  <button className="text-text-secondary hover:text-danger text-sm font-medium cursor-pointer">
                    Sign Out
                  </button>
                </SignOutButton>
              </div>
            ) : (
              <>
                <Link
                  href="/sign-in"
                  className="text-text-secondary hover:text-text-primary text-sm font-medium"
                >
                  Sign In
                </Link>
                <Link
                  href="/sign-up"
                  className="bg-primary hover:bg-primary-hover text-white px-4 py-2 rounded-lg text-sm font-medium"
                >
                  Get Started
                </Link>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden text-text-secondary hover:text-text-primary cursor-pointer"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              {mobileOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileOpen && (
          <div className="md:hidden pb-4 space-y-2">
            <Link
              href="/directory"
              className="block py-2 text-text-secondary hover:text-text-primary text-sm"
              onClick={() => setMobileOpen(false)}
            >
              Directory
            </Link>
            {isSignedIn ? (
              <>
                <Link
                  href="/dashboard"
                  className="block py-2 text-text-secondary hover:text-text-primary text-sm"
                  onClick={() => setMobileOpen(false)}
                >
                  Dashboard
                </Link>
                <Link
                  href="/companies/register"
                  className="block py-2 text-text-secondary hover:text-text-primary text-sm"
                  onClick={() => setMobileOpen(false)}
                >
                  Register Company
                </Link>
                <Link
                  href="/profile"
                  className="block py-2 text-text-secondary hover:text-text-primary text-sm"
                  onClick={() => setMobileOpen(false)}
                >
                  Profile
                </Link>
                <SignOutButton>
                  <button className="block py-2 text-danger text-sm cursor-pointer">
                    Sign Out
                  </button>
                </SignOutButton>
              </>
            ) : (
              <>
                <Link
                  href="/sign-in"
                  className="block py-2 text-text-secondary hover:text-text-primary text-sm"
                  onClick={() => setMobileOpen(false)}
                >
                  Sign In
                </Link>
                <Link
                  href="/sign-up"
                  className="block py-2 bg-primary text-white text-center rounded-lg text-sm"
                  onClick={() => setMobileOpen(false)}
                >
                  Get Started
                </Link>
              </>
            )}
          </div>
        )}
      </div>
    </nav>
  );
}
