"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

interface Stats {
  totalUsers: number;
  totalCompanies: number;
  pendingCompanies: number;
  approvedCompanies: number;
  rejectedCompanies: number;
}

interface RecentUser {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  role: string;
  createdAt: string;
  _count: { companies: number };
}

interface Company {
  id: string;
  name: string;
  description: string;
  ownerName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  region: string;
  website: string | null;
  logoUrl: string | null;
  licenseNumber: string;
  taxpayerNumber: string;
  status: string;
  rejectionReason: string | null;
  createdAt: string;
  user: { firstName: string; lastName: string; email?: string };
}

interface StatusCount {
  status: string;
  _count: number;
}

type AdminView = "overview" | "companies" | "users";

export default function AdminPage() {
  const [view, setView] = useState<AdminView>("overview");
  const [stats, setStats] = useState<Stats | null>(null);
  const [recentUsers, setRecentUsers] = useState<RecentUser[]>([]);
  const [recentCompanies, setRecentCompanies] = useState<Company[]>([]);
  const [companies, setCompanies] = useState<Company[]>([]);
  const [counts, setCounts] = useState<StatusCount[]>([]);
  const [activeTab, setActiveTab] = useState("PENDING");
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState<string | null>(null);
  const [selectedCompany, setSelectedCompany] = useState<Company | null>(null);
  const [rejectionReason, setRejectionReason] = useState("");
  const [error, setError] = useState("");

  // Fetch overview stats
  const fetchStats = async () => {
    try {
      const res = await fetch("/api/admin/stats");
      if (res.status === 403) {
        setError("Access denied. Admin privileges required.");
        return;
      }
      const data = await res.json();
      setStats(data.stats);
      setRecentUsers(data.recentUsers || []);
      setRecentCompanies(data.recentCompanies || []);
    } catch {
      setError("Failed to load dashboard data");
    } finally {
      setLoading(false);
    }
  };

  // Fetch companies by status
  const fetchCompanies = async (status: string) => {
    setLoading(true);
    try {
      const res = await fetch(`/api/admin/companies?status=${status}`);
      if (res.status === 403) {
        setError("Access denied. Admin privileges required.");
        setLoading(false);
        return;
      }
      const data = await res.json();
      setCompanies(data.companies || []);
      setCounts(data.counts || []);
    } catch {
      setError("Failed to load companies");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (view === "overview") {
      fetchStats();
    } else if (view === "companies") {
      fetchCompanies(activeTab);
    }
  }, [view, activeTab]);

  const handleAction = async (companyId: string, action: "APPROVED" | "REJECTED") => {
    if (action === "REJECTED" && !rejectionReason.trim()) {
      setError("Please provide a reason for rejection");
      return;
    }

    setActionLoading(companyId);
    setError("");

    try {
      const res = await fetch("/api/admin/companies", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          companyId,
          action,
          rejectionReason: action === "REJECTED" ? rejectionReason : undefined,
        }),
      });

      if (res.ok) {
        setSelectedCompany(null);
        setRejectionReason("");
        fetchCompanies(activeTab);
        // Also refresh stats
        fetchStats();
      } else {
        const data = await res.json();
        setError(data.error || "Action failed");
      }
    } catch {
      setError("Something went wrong");
    } finally {
      setActionLoading(null);
    }
  };

  const getCount = (status: string) => {
    return counts.find((c) => c.status === status)?._count || 0;
  };

  const formatDate = (date: string) => {
    const d = new Date(date);
    const now = new Date();
    const diff = now.getTime() - d.getTime();
    const mins = Math.floor(diff / 60000);
    const hrs = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);

    if (mins < 1) return "Just now";
    if (mins < 60) return `${mins}m ago`;
    if (hrs < 24) return `${hrs}h ago`;
    if (days < 7) return `${days}d ago`;
    return d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
  };

  if (error === "Access denied. Admin privileges required.") {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16 text-center">
        <div className="w-20 h-20 bg-danger/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
          <svg className="w-10 h-10 text-danger" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728A9 9 0 015.636 5.636m12.728 12.728L5.636 5.636" />
          </svg>
        </div>
        <h2 className="text-2xl font-bold text-text-primary mb-2">Access Denied</h2>
        <p className="text-text-secondary max-w-md mx-auto">You don&apos;t have admin privileges to access this page. Contact the system administrator.</p>
      </div>
    );
  }

  const navItems = [
    {
      key: "overview" as AdminView,
      label: "Overview",
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zm10 0a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zm10 0a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
        </svg>
      ),
    },
    {
      key: "companies" as AdminView,
      label: "Companies",
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
        </svg>
      ),
    },
    {
      key: "users" as AdminView,
      label: "Users",
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-3.07M12 6.375a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zm8.25 2.25a2.625 2.625 0 11-5.25 0 2.625 2.625 0 015.25 0z" />
        </svg>
      ),
    },
  ];

  return (
    <div className="min-h-[calc(100vh-80px)] bg-background-secondary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
          <div>
            <div className="flex items-center gap-3 mb-1">
              <div className="w-10 h-10 bg-accent rounded-xl flex items-center justify-center">
                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
                </svg>
              </div>
              <div>
                <h1 className="text-2xl font-bold text-text-primary">Admin Dashboard</h1>
                <p className="text-text-secondary text-sm">Manage your TrustBuild platform</p>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Link
              href="/directory"
              className="px-4 py-2 bg-white border border-border-custom rounded-lg text-text-secondary text-sm hover:text-text-primary hover:border-text-secondary/30 transition-colors"
            >
              View Directory
            </Link>
            <Link
              href="/dashboard"
              className="px-4 py-2 bg-white border border-border-custom rounded-lg text-text-secondary text-sm hover:text-text-primary hover:border-text-secondary/30 transition-colors"
            >
              User Dashboard
            </Link>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex gap-1 bg-white border border-border-custom rounded-xl p-1.5 mb-8 w-fit shadow-sm">
          {navItems.map((item) => (
            <button
              key={item.key}
              onClick={() => setView(item.key)}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-medium transition-all cursor-pointer ${
                view === item.key
                  ? "bg-accent text-white shadow-sm"
                  : "text-text-secondary hover:text-text-primary hover:bg-background-secondary"
              }`}
            >
              {item.icon}
              {item.label}
            </button>
          ))}
        </div>

        {error && error !== "Access denied. Admin privileges required." && (
          <div className="bg-danger/10 border border-danger/20 text-danger rounded-xl p-4 mb-6 text-sm flex items-center gap-2">
            <svg className="w-5 h-5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z" />
            </svg>
            {error}
          </div>
        )}

        {/* OVERVIEW VIEW */}
        {view === "overview" && (
          <>
            {loading ? (
              <OverviewSkeleton />
            ) : stats ? (
              <>
                {/* Stats Grid */}
                <div className="grid grid-cols-2 lg:grid-cols-5 gap-4 mb-8">
                  <StatCard
                    label="Total Users"
                    value={stats.totalUsers}
                    icon={
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-3.07M12 6.375a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zm8.25 2.25a2.625 2.625 0 11-5.25 0 2.625 2.625 0 015.25 0z" />
                      </svg>
                    }
                    color="bg-blue-500"
                    bgColor="bg-blue-50"
                    textColor="text-blue-600"
                  />
                  <StatCard
                    label="Total Companies"
                    value={stats.totalCompanies}
                    icon={
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                      </svg>
                    }
                    color="bg-accent"
                    bgColor="bg-indigo-50"
                    textColor="text-accent"
                  />
                  <StatCard
                    label="Pending Review"
                    value={stats.pendingCompanies}
                    icon={
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    }
                    color="bg-warning"
                    bgColor="bg-amber-50"
                    textColor="text-warning"
                  />
                  <StatCard
                    label="Approved"
                    value={stats.approvedCompanies}
                    icon={
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    }
                    color="bg-success"
                    bgColor="bg-emerald-50"
                    textColor="text-success"
                  />
                  <StatCard
                    label="Rejected"
                    value={stats.rejectedCompanies}
                    icon={
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.75 9.75l4.5 4.5m0-4.5l-4.5 4.5M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    }
                    color="bg-danger"
                    bgColor="bg-red-50"
                    textColor="text-danger"
                  />
                </div>

                {/* Quick Actions */}
                {stats.pendingCompanies > 0 && (
                  <div className="bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-200 rounded-xl p-5 mb-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-warning/20 rounded-lg flex items-center justify-center shrink-0">
                        <svg className="w-5 h-5 text-warning" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126z" />
                        </svg>
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-amber-900">
                          {stats.pendingCompanies} company{stats.pendingCompanies > 1 ? "ies" : ""} awaiting review
                        </p>
                        <p className="text-xs text-amber-700">Review and approve or reject pending registrations</p>
                      </div>
                    </div>
                    <button
                      onClick={() => { setView("companies"); setActiveTab("PENDING"); }}
                      className="px-4 py-2 bg-warning hover:bg-warning/90 text-white rounded-lg text-sm font-medium whitespace-nowrap cursor-pointer transition-colors"
                    >
                      Review Now
                    </button>
                  </div>
                )}

                {/* Two Column Layout */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {/* Recent Companies */}
                  <div className="bg-white border border-border-custom rounded-xl shadow-sm">
                    <div className="flex items-center justify-between px-6 py-4 border-b border-border-custom">
                      <h2 className="font-semibold text-text-primary">Recent Companies</h2>
                      <button
                        onClick={() => setView("companies")}
                        className="text-primary text-sm hover:underline cursor-pointer"
                      >
                        View All
                      </button>
                    </div>
                    <div className="divide-y divide-border-custom">
                      {recentCompanies.length === 0 ? (
                        <div className="px-6 py-10 text-center text-text-secondary text-sm">
                          No companies registered yet
                        </div>
                      ) : (
                        recentCompanies.map((company) => (
                          <div key={company.id} className="px-6 py-4 flex items-center gap-3 hover:bg-background-secondary/50 transition-colors">
                            {company.logoUrl ? (
                              <img src={company.logoUrl} alt={company.name} className="w-10 h-10 rounded-lg object-cover border border-border-custom shrink-0" />
                            ) : (
                              <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center shrink-0">
                                <span className="text-primary font-bold text-sm">{company.name[0]}</span>
                              </div>
                            )}
                            <div className="flex-1 min-w-0">
                              <p className="text-sm font-medium text-text-primary truncate">{company.name}</p>
                              <p className="text-xs text-text-secondary">{company.city}, {company.region}</p>
                            </div>
                            <div className="flex flex-col items-end gap-1 shrink-0">
                              <StatusBadge status={company.status} />
                              <span className="text-xs text-text-secondary">{formatDate(company.createdAt)}</span>
                            </div>
                          </div>
                        ))
                      )}
                    </div>
                  </div>

                  {/* Recent Users */}
                  <div className="bg-white border border-border-custom rounded-xl shadow-sm">
                    <div className="flex items-center justify-between px-6 py-4 border-b border-border-custom">
                      <h2 className="font-semibold text-text-primary">Recent Users</h2>
                      <button
                        onClick={() => setView("users")}
                        className="text-primary text-sm hover:underline cursor-pointer"
                      >
                        View All
                      </button>
                    </div>
                    <div className="divide-y divide-border-custom">
                      {recentUsers.length === 0 ? (
                        <div className="px-6 py-10 text-center text-text-secondary text-sm">
                          No users registered yet
                        </div>
                      ) : (
                        recentUsers.map((user) => (
                          <div key={user.id} className="px-6 py-4 flex items-center gap-3 hover:bg-background-secondary/50 transition-colors">
                            <div className="w-10 h-10 bg-accent/10 rounded-full flex items-center justify-center shrink-0">
                              <span className="text-accent font-semibold text-sm">
                                {user.firstName[0]}{user.lastName[0]}
                              </span>
                            </div>
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center gap-2">
                                <p className="text-sm font-medium text-text-primary truncate">
                                  {user.firstName} {user.lastName}
                                </p>
                                {user.role === "ADMIN" && (
                                  <span className="text-[10px] px-1.5 py-0.5 bg-accent/10 text-accent rounded font-semibold uppercase">Admin</span>
                                )}
                              </div>
                              <p className="text-xs text-text-secondary truncate">{user.email}</p>
                            </div>
                            <div className="flex flex-col items-end gap-1 shrink-0">
                              <span className="text-xs text-text-secondary">{user._count.companies} compan{user._count.companies === 1 ? "y" : "ies"}</span>
                              <span className="text-xs text-text-secondary">{formatDate(user.createdAt)}</span>
                            </div>
                          </div>
                        ))
                      )}
                    </div>
                  </div>
                </div>

                {/* Platform Info Bar */}
                <div className="mt-8 bg-white border border-border-custom rounded-xl p-6 shadow-sm">
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                    <div className="text-center">
                      <p className="text-2xl font-bold text-text-primary">{stats.totalUsers}</p>
                      <p className="text-xs text-text-secondary mt-1">Registered Users</p>
                    </div>
                    <div className="text-center">
                      <p className="text-2xl font-bold text-text-primary">{stats.approvedCompanies}</p>
                      <p className="text-xs text-text-secondary mt-1">Verified Companies</p>
                    </div>
                    <div className="text-center">
                      <p className="text-2xl font-bold text-primary">
                        {stats.totalCompanies > 0
                          ? Math.round((stats.approvedCompanies / stats.totalCompanies) * 100)
                          : 0}%
                      </p>
                      <p className="text-xs text-text-secondary mt-1">Approval Rate</p>
                    </div>
                    <div className="text-center">
                      <p className="text-2xl font-bold text-text-primary">
                        {stats.totalUsers > 0
                          ? (stats.totalCompanies / stats.totalUsers).toFixed(1)
                          : "0"}
                      </p>
                      <p className="text-xs text-text-secondary mt-1">Avg Companies/User</p>
                    </div>
                  </div>
                </div>
              </>
            ) : null}
          </>
        )}

        {/* COMPANIES VIEW */}
        {view === "companies" && (
          <CompaniesView
            companies={companies}
            counts={counts}
            activeTab={activeTab}
            setActiveTab={setActiveTab}
            loading={loading}
            actionLoading={actionLoading}
            selectedCompany={selectedCompany}
            setSelectedCompany={setSelectedCompany}
            rejectionReason={rejectionReason}
            setRejectionReason={setRejectionReason}
            handleAction={handleAction}
            getCount={getCount}
            formatDate={formatDate}
          />
        )}

        {/* USERS VIEW */}
        {view === "users" && (
          <UsersView recentUsers={recentUsers} loading={loading} formatDate={formatDate} />
        )}
      </div>
    </div>
  );
}

// ─── Sub-Components ──────────────────────────────────────────────────────────

function StatCard({
  label,
  value,
  icon,
  bgColor,
  textColor,
}: {
  label: string;
  value: number;
  icon: React.ReactNode;
  color: string;
  bgColor: string;
  textColor: string;
}) {
  return (
    <div className="bg-white border border-border-custom rounded-xl p-5 shadow-sm hover:shadow-md transition-shadow">
      <div className="flex items-center justify-between mb-3">
        <div className={`w-11 h-11 ${bgColor} rounded-xl flex items-center justify-center ${textColor}`}>
          {icon}
        </div>
      </div>
      <p className="text-2xl font-bold text-text-primary">{value}</p>
      <p className="text-text-secondary text-xs mt-1">{label}</p>
    </div>
  );
}

function StatusBadge({ status }: { status: string }) {
  const styles: Record<string, string> = {
    PENDING: "bg-amber-50 text-amber-700 border-amber-200",
    APPROVED: "bg-emerald-50 text-emerald-700 border-emerald-200",
    REJECTED: "bg-red-50 text-red-700 border-red-200",
  };

  return (
    <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border ${styles[status] || styles.PENDING}`}>
      {status}
    </span>
  );
}

function OverviewSkeleton() {
  return (
    <>
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4 mb-8">
        {[1, 2, 3, 4, 5].map((i) => (
          <div key={i} className="bg-white border border-border-custom rounded-xl p-5 animate-pulse">
            <div className="w-11 h-11 bg-gray-100 rounded-xl mb-3" />
            <div className="h-7 bg-gray-100 rounded w-12 mb-2" />
            <div className="h-3 bg-gray-100 rounded w-20" />
          </div>
        ))}
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {[1, 2].map((i) => (
          <div key={i} className="bg-white border border-border-custom rounded-xl animate-pulse">
            <div className="px-6 py-4 border-b border-border-custom">
              <div className="h-5 bg-gray-100 rounded w-32" />
            </div>
            {[1, 2, 3].map((j) => (
              <div key={j} className="px-6 py-4 flex items-center gap-3">
                <div className="w-10 h-10 bg-gray-100 rounded-lg" />
                <div className="flex-1">
                  <div className="h-4 bg-gray-100 rounded w-32 mb-2" />
                  <div className="h-3 bg-gray-100 rounded w-24" />
                </div>
              </div>
            ))}
          </div>
        ))}
      </div>
    </>
  );
}

function CompaniesView({
  companies,
  activeTab,
  setActiveTab,
  loading,
  actionLoading,
  selectedCompany,
  setSelectedCompany,
  rejectionReason,
  setRejectionReason,
  handleAction,
  getCount,
  formatDate,
}: {
  companies: Company[];
  counts: StatusCount[];
  activeTab: string;
  setActiveTab: (t: string) => void;
  loading: boolean;
  actionLoading: string | null;
  selectedCompany: Company | null;
  setSelectedCompany: (c: Company | null) => void;
  rejectionReason: string;
  setRejectionReason: (r: string) => void;
  handleAction: (id: string, action: "APPROVED" | "REJECTED") => void;
  getCount: (s: string) => number;
  formatDate: (d: string) => string;
}) {
  const tabs = [
    { key: "PENDING", label: "Pending", color: "text-amber-700", bg: "bg-amber-50", border: "border-amber-200" },
    { key: "APPROVED", label: "Approved", color: "text-emerald-700", bg: "bg-emerald-50", border: "border-emerald-200" },
    { key: "REJECTED", label: "Rejected", color: "text-red-700", bg: "bg-red-50", border: "border-red-200" },
  ];

  return (
    <>
      {/* Status Summary Cards */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        {tabs.map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            className={`p-4 rounded-xl border text-left transition-all cursor-pointer ${
              activeTab === tab.key
                ? `${tab.bg} ${tab.border} shadow-sm`
                : "bg-white border-border-custom hover:border-text-secondary/20"
            }`}
          >
            <p className={`text-2xl font-bold ${activeTab === tab.key ? tab.color : "text-text-primary"}`}>
              {getCount(tab.key)}
            </p>
            <p className="text-text-secondary text-xs mt-1">{tab.label} Companies</p>
          </button>
        ))}
      </div>

      {/* Filter Tabs */}
      <div className="flex gap-1 bg-white border border-border-custom rounded-lg p-1 mb-6 w-fit shadow-sm">
        {tabs.map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            className={`px-4 py-2 rounded-md text-sm font-medium cursor-pointer transition-all ${
              activeTab === tab.key
                ? "bg-accent text-white shadow-sm"
                : "text-text-secondary hover:text-text-primary"
            }`}
          >
            {tab.label} ({getCount(tab.key)})
          </button>
        ))}
      </div>

      {/* Companies List */}
      {loading ? (
        <div className="space-y-3">
          {[1, 2, 3].map((i) => (
            <div key={i} className="bg-white border border-border-custom rounded-xl p-5 animate-pulse">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-gray-100 rounded-xl" />
                <div className="flex-1">
                  <div className="h-4 bg-gray-100 rounded w-40 mb-2" />
                  <div className="h-3 bg-gray-100 rounded w-28" />
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : companies.length === 0 ? (
        <div className="bg-white border border-border-custom rounded-xl p-16 text-center shadow-sm">
          <div className="w-16 h-16 bg-background-secondary rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8 text-text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
            </svg>
          </div>
          <h3 className="text-text-primary font-semibold mb-1">No {activeTab.toLowerCase()} companies</h3>
          <p className="text-text-secondary text-sm">Companies with this status will appear here</p>
        </div>
      ) : (
        <div className="space-y-3">
          {companies.map((company) => (
            <div key={company.id} className="bg-white border border-border-custom rounded-xl shadow-sm hover:shadow-md transition-shadow overflow-hidden">
              <div className="p-5">
                <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                  <div className="flex items-center gap-3 flex-1 min-w-0">
                    {company.logoUrl ? (
                      <img src={company.logoUrl} alt={company.name} className="w-12 h-12 rounded-xl object-cover border border-border-custom shrink-0" />
                    ) : (
                      <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center shrink-0">
                        <span className="text-primary font-bold">{company.name[0]}</span>
                      </div>
                    )}
                    <div className="min-w-0">
                      <h3 className="text-text-primary font-semibold text-sm truncate">{company.name}</h3>
                      <p className="text-text-secondary text-xs">
                        {company.city}, {company.region} &middot; by {company.user.firstName} {company.user.lastName}
                      </p>
                      <p className="text-text-secondary text-xs mt-0.5">{formatDate(company.createdAt)}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      onClick={() => setSelectedCompany(selectedCompany?.id === company.id ? null : company)}
                      className="px-3.5 py-2 bg-background-secondary border border-border-custom rounded-lg text-text-secondary text-xs hover:text-text-primary cursor-pointer transition-colors"
                    >
                      {selectedCompany?.id === company.id ? "Hide Details" : "View Details"}
                    </button>
                    {activeTab === "PENDING" && (
                      <>
                        <button
                          onClick={() => handleAction(company.id, "APPROVED")}
                          disabled={actionLoading === company.id}
                          className="px-3.5 py-2 bg-emerald-50 border border-emerald-200 rounded-lg text-emerald-700 text-xs font-medium hover:bg-emerald-100 cursor-pointer disabled:opacity-50 transition-colors"
                        >
                          {actionLoading === company.id ? "..." : "Approve"}
                        </button>
                        <button
                          onClick={() => setSelectedCompany(company)}
                          className="px-3.5 py-2 bg-red-50 border border-red-200 rounded-lg text-red-700 text-xs font-medium hover:bg-red-100 cursor-pointer transition-colors"
                        >
                          Reject
                        </button>
                      </>
                    )}
                  </div>
                </div>
              </div>

              {/* Expanded Details */}
              {selectedCompany?.id === company.id && (
                <div className="border-t border-border-custom bg-background-secondary/30 p-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-4 text-sm">
                    <DetailField label="Description" value={company.description} />
                    <DetailField label="Owner" value={company.ownerName} />
                    <DetailField label="Email" value={company.email} />
                    <DetailField label="Phone" value={company.phone} />
                    <DetailField label="Address" value={company.address} />
                    <DetailField label="Website" value={company.website || "N/A"} />
                    <DetailField label="License Number" value={company.licenseNumber} mono />
                    <DetailField label="Taxpayer Number" value={company.taxpayerNumber} mono />
                    <DetailField label="Submitted" value={new Date(company.createdAt).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })} />
                    {company.rejectionReason && (
                      <div className="sm:col-span-2 lg:col-span-3">
                        <DetailField label="Rejection Reason" value={company.rejectionReason} />
                      </div>
                    )}
                  </div>

                  {activeTab === "PENDING" && (
                    <div className="mt-5 pt-5 border-t border-border-custom">
                      <label className="block text-text-secondary text-xs font-medium mb-1.5">
                        Rejection Reason (required to reject)
                      </label>
                      <textarea
                        value={rejectionReason}
                        onChange={(e) => setRejectionReason(e.target.value)}
                        rows={2}
                        className="w-full bg-white border border-border-custom rounded-lg px-3 py-2.5 text-text-primary text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary resize-none mb-3"
                        placeholder="Explain why this company is being rejected..."
                      />
                      <div className="flex gap-2">
                        <button
                          onClick={() => handleAction(company.id, "APPROVED")}
                          disabled={actionLoading === company.id}
                          className="px-5 py-2.5 bg-success hover:bg-success/90 text-white rounded-lg text-sm font-medium cursor-pointer disabled:opacity-50 transition-colors"
                        >
                          Approve Company
                        </button>
                        <button
                          onClick={() => handleAction(company.id, "REJECTED")}
                          disabled={actionLoading === company.id || !rejectionReason.trim()}
                          className="px-5 py-2.5 bg-danger hover:bg-danger/90 text-white rounded-lg text-sm font-medium cursor-pointer disabled:opacity-50 transition-colors"
                        >
                          Reject Company
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </>
  );
}

function DetailField({ label, value, mono }: { label: string; value: string; mono?: boolean }) {
  return (
    <div>
      <p className="text-text-secondary text-xs font-medium mb-0.5">{label}</p>
      <p className={`text-text-primary text-sm ${mono ? "font-mono" : ""}`}>{value}</p>
    </div>
  );
}

function UsersView({
  recentUsers,
  loading,
  formatDate,
}: {
  recentUsers: RecentUser[];
  loading: boolean;
  formatDate: (d: string) => string;
}) {
  return (
    <div className="bg-white border border-border-custom rounded-xl shadow-sm overflow-hidden">
      <div className="px-6 py-4 border-b border-border-custom">
        <h2 className="font-semibold text-text-primary">All Users</h2>
        <p className="text-text-secondary text-xs mt-0.5">Registered platform users</p>
      </div>

      {loading ? (
        <div className="divide-y divide-border-custom">
          {[1, 2, 3, 4, 5].map((i) => (
            <div key={i} className="px-6 py-4 flex items-center gap-3 animate-pulse">
              <div className="w-10 h-10 bg-gray-100 rounded-full" />
              <div className="flex-1">
                <div className="h-4 bg-gray-100 rounded w-32 mb-2" />
                <div className="h-3 bg-gray-100 rounded w-48" />
              </div>
            </div>
          ))}
        </div>
      ) : recentUsers.length === 0 ? (
        <div className="px-6 py-16 text-center">
          <p className="text-text-secondary text-sm">No users found</p>
        </div>
      ) : (
        <>
          {/* Table Header */}
          <div className="hidden sm:grid grid-cols-12 gap-4 px-6 py-3 bg-background-secondary text-xs font-medium text-text-secondary uppercase tracking-wider border-b border-border-custom">
            <div className="col-span-4">User</div>
            <div className="col-span-3">Email</div>
            <div className="col-span-2">Role</div>
            <div className="col-span-1 text-center">Companies</div>
            <div className="col-span-2 text-right">Joined</div>
          </div>

          <div className="divide-y divide-border-custom">
            {recentUsers.map((user) => (
              <div key={user.id} className="grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-4 px-6 py-4 items-center hover:bg-background-secondary/50 transition-colors">
                <div className="col-span-4 flex items-center gap-3">
                  <div className="w-9 h-9 bg-accent/10 rounded-full flex items-center justify-center shrink-0">
                    <span className="text-accent font-semibold text-xs">{user.firstName[0]}{user.lastName[0]}</span>
                  </div>
                  <p className="text-sm font-medium text-text-primary truncate">{user.firstName} {user.lastName}</p>
                </div>
                <div className="col-span-3">
                  <p className="text-sm text-text-secondary truncate">{user.email}</p>
                </div>
                <div className="col-span-2">
                  {user.role === "ADMIN" ? (
                    <span className="text-xs px-2 py-1 bg-accent/10 text-accent rounded-full font-semibold">Admin</span>
                  ) : (
                    <span className="text-xs px-2 py-1 bg-gray-100 text-text-secondary rounded-full font-medium">User</span>
                  )}
                </div>
                <div className="col-span-1 text-center">
                  <span className="text-sm text-text-primary font-medium">{user._count.companies}</span>
                </div>
                <div className="col-span-2 text-right">
                  <span className="text-xs text-text-secondary">{formatDate(user.createdAt)}</span>
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
