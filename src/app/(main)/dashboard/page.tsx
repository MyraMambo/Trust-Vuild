"use client";

import { useUser } from "@clerk/nextjs";
import { useEffect, useState } from "react";
import Link from "next/link";

interface Company {
  id: string;
  name: string;
  city: string;
  region: string;
  status: "PENDING" | "APPROVED" | "REJECTED";
  logoUrl: string | null;
  createdAt: string;
}

export default function DashboardPage() {
  const { user } = useUser();
  const [companies, setCompanies] = useState<Company[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchCompanies() {
      try {
        const res = await fetch("/api/companies?my=true");
        const data = await res.json();
        setCompanies(data.companies || []);
      } catch {
        console.error("Failed to fetch companies");
      } finally {
        setLoading(false);
      }
    }
    fetchCompanies();
  }, []);

  const statusColors = {
    PENDING: "bg-warning/10 text-warning border-warning/20",
    APPROVED: "bg-success/10 text-success border-success/20",
    REJECTED: "bg-danger/10 text-danger border-danger/20",
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Welcome Section */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-text-primary mb-1">
          Welcome back, {user?.firstName}
        </h1>
        <p className="text-text-secondary">
          Manage your companies and track their verification status
        </p>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
        <div className="bg-surface border border-border-custom rounded-xl p-5">
          <p className="text-text-secondary text-sm">Total Companies</p>
          <p className="text-2xl font-bold text-text-primary mt-1">
            {companies.length}
          </p>
        </div>
        <div className="bg-surface border border-border-custom rounded-xl p-5">
          <p className="text-text-secondary text-sm">Approved</p>
          <p className="text-2xl font-bold text-success mt-1">
            {companies.filter((c) => c.status === "APPROVED").length}
          </p>
        </div>
        <div className="bg-surface border border-border-custom rounded-xl p-5">
          <p className="text-text-secondary text-sm">Pending Review</p>
          <p className="text-2xl font-bold text-warning mt-1">
            {companies.filter((c) => c.status === "PENDING").length}
          </p>
        </div>
      </div>

      {/* Companies Section */}
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg font-semibold text-text-primary">
          Your Companies
        </h2>
        <Link
          href="/companies/register"
          className="bg-primary hover:bg-primary-hover text-white px-4 py-2 rounded-lg text-sm font-medium"
        >
          + Register New
        </Link>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className="bg-surface border border-border-custom rounded-xl p-5 animate-pulse"
            >
              <div className="h-4 bg-border-custom rounded w-2/3 mb-3" />
              <div className="h-3 bg-border-custom rounded w-1/2 mb-2" />
              <div className="h-3 bg-border-custom rounded w-1/3" />
            </div>
          ))}
        </div>
      ) : companies.length === 0 ? (
        <div className="bg-surface border border-border-custom rounded-xl p-12 text-center">
          <div className="w-16 h-16 bg-background-secondary rounded-full flex items-center justify-center mx-auto mb-4">
            <svg
              className="w-8 h-8 text-text-secondary"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
              />
            </svg>
          </div>
          <h3 className="text-text-primary font-semibold mb-2">
            No companies yet
          </h3>
          <p className="text-text-secondary text-sm mb-4">
            Register your construction company to get listed on TrustBuild
          </p>
          <Link
            href="/companies/register"
            className="inline-block bg-primary hover:bg-primary-hover text-white px-6 py-2.5 rounded-lg text-sm font-medium"
          >
            Register Your Company
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {companies.map((company) => (
            <Link
              key={company.id}
              href={`/companies/${company.id}`}
              className="bg-surface border border-border-custom rounded-xl p-5 hover:border-primary/30 group"
            >
              <div className="flex items-start gap-3 mb-3">
                {company.logoUrl ? (
                  <img
                    src={company.logoUrl}
                    alt={company.name}
                    className="w-10 h-10 rounded-lg object-cover"
                  />
                ) : (
                  <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                    <span className="text-primary font-bold text-sm">
                      {company.name[0]}
                    </span>
                  </div>
                )}
                <div className="flex-1 min-w-0">
                  <h3 className="text-text-primary font-semibold text-sm group-hover:text-primary truncate">
                    {company.name}
                  </h3>
                  <p className="text-text-secondary text-xs">
                    {company.city}, {company.region}
                  </p>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span
                  className={`text-xs px-2 py-1 rounded-full border ${statusColors[company.status]}`}
                >
                  {company.status}
                </span>
                <span className="text-text-secondary text-xs">
                  {new Date(company.createdAt).toLocaleDateString()}
                </span>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
