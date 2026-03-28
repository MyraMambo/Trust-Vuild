"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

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
  createdAt: string;
  user: { firstName: string; lastName: string; email: string };
}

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

interface RecentCompany {
  id: string;
  name: string;
  city: string;
  region: string;
  status: string;
  logoUrl: string | null;
  createdAt: string;
  user: { firstName: string; lastName: string };
}

export default function AdminPage() {
  const [stats, setStats] = useState<Stats | null>(null);
  const [recentUsers, setRecentUsers] = useState<RecentUser[]>([]);
  const [recentCompanies, setRecentCompanies] = useState<RecentCompany[]>([]);
  const [companies, setCompanies] = useState<Company[]>([]);
  const [activeTab, setActiveTab] = useState("PENDING");
  const [loading, setLoading] = useState(true);
  const [companiesLoading, setCompaniesLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState<string | null>(null);
  const [selectedCompany, setSelectedCompany] = useState<Company | null>(null);
  const [rejectionReason, setRejectionReason] = useState("");
  const [error, setError] = useState("");
  const [activeView, setActiveView] = useState<"overview" | "companies" | "users">("overview");

  useEffect(() => {
    fetchStats();
  }, []);

  useEffect(() => {
    if (activeView === "companies" || activeView === "overview") {
      fetchCompanies(activeTab);
    }
  }, [activeTab, activeView]);

  const fetchStats = async () => {
    try {
      const res = await fetch("/api/admin/stats");
      if (res.status === 403) {
        setError("Access denied. Admin privileges required.");
        setLoading(false);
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

  const fetchCompanies = async (status: string) => {
    setCompaniesLoading(true);
    try {
      const res = await fetch(`/api/admin/companies?status=${status}`);
      const data = await res.json();
      setCompanies(data.companies || []);
    } catch {
      // silent
    } finally {
      setCompaniesLoading(false);
    }
  };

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
        body: JSON.stringify({ companyId, action, rejectionReason: action === "REJECTED" ? rejectionReason : undefined }),
      });
      if (res.ok) {
        setSelectedCompany(null);
        setRejectionReason("");
        fetchCompanies(activeTab);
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

  if (error === "Access denied. Admin privileges required.") {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16 text-center">
        <div className="w-16 h-16 bg-danger/10 rounded-full flex items-center justify-center mx-auto mb-4">
          <svg className="w-8 h-8 text-danger" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728A9 9 0 015.636 5.636m12.728 12.728L5.636 5.636" />
          </svg>
        </div>
        <h2 className="text-xl font-bold font-heading text-text-primary mb-2">Access Denied</h2>
        <p className="text-text-secondary text-sm">You need admin privileges to access this page.</p>
      </div>
    );
  }

  const statusConfig = {
    PENDING: { color: "text-warning", bg: "bg-warning/10", border: "border-warning/20", label: "Pending" },
    APPROVED: { color: "text-success", bg: "bg-success/10", border: "border-success/20", label: "Approved" },
    REJECTED: { color: "text-danger", bg: "bg-danger/10", border: "border-danger/20", label: "Rejected" },
  };

  const sidebarItems = [
    { key: "overview" as const, label: "Overview", icon: "M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" },
    { key: "companies" as const, label: "Companies", icon: "M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" },
    { key: "users" as const, label: "Users", icon: "M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold font-heading text-text-primary flex items-center gap-2">
            <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
            </svg>
            Admin Dashboard
          </h1>
          <p className="text-text-secondary text-sm mt-0.5">Manage users, companies, and platform activity</p>
        </div>
        <div className="flex items-center gap-1.5 mt-3 sm:mt-0 bg-background-secondary border border-border-custom rounded-xl p-1">
          {sidebarItems.map((item) => (
            <button key={item.key} onClick={() => setActiveView(item.key)}
              className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs sm:text-sm font-medium cursor-pointer transition-colors ${
                activeView === item.key ? "bg-white text-primary shadow-sm" : "text-text-secondary hover:text-text-primary"
              }`}>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d={item.icon} />
              </svg>
              <span className="hidden sm:inline">{item.label}</span>
            </button>
          ))}
        </div>
      </div>

      {error && error !== "Access denied. Admin privileges required." && (
        <div className="bg-danger/5 border border-danger/20 text-danger rounded-xl p-3 mb-5 text-sm flex items-center gap-2">
          <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          {error}
        </div>
      )}

      {/* Stats Cards */}
      {loading ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4 mb-6">
          {[1, 2, 3, 4, 5].map((i) => (
            <div key={i} className="bg-white border border-border-custom rounded-xl p-4 animate-pulse">
              <div className="h-8 bg-border-custom rounded w-1/2 mb-2" />
              <div className="h-4 bg-border-custom rounded w-3/4" />
            </div>
          ))}
        </div>
      ) : stats && (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4 mb-6">
          {[
            { label: "Total Users", value: stats.totalUsers, icon: "M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z", color: "text-accent", iconBg: "bg-accent/10" },
            { label: "Total Companies", value: stats.totalCompanies, icon: "M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4", color: "text-primary", iconBg: "bg-primary/10" },
            { label: "Pending", value: stats.pendingCompanies, icon: "M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z", color: "text-warning", iconBg: "bg-warning/10" },
            { label: "Approved", value: stats.approvedCompanies, icon: "M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z", color: "text-success", iconBg: "bg-success/10" },
            { label: "Rejected", value: stats.rejectedCompanies, icon: "M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z", color: "text-danger", iconBg: "bg-danger/10" },
          ].map((s) => (
            <div key={s.label} className="bg-white border border-border-custom rounded-xl p-4 hover:shadow-md transition-shadow">
              <div className={`w-9 h-9 ${s.iconBg} rounded-lg flex items-center justify-center mb-2`}>
                <svg className={`w-4.5 h-4.5 ${s.color}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d={s.icon} />
                </svg>
              </div>
              <p className={`text-2xl font-bold font-heading ${s.color}`}>{s.value}</p>
              <p className="text-text-secondary text-xs mt-0.5">{s.label}</p>
            </div>
          ))}
        </div>
      )}

      {/* OVERVIEW VIEW */}
      {activeView === "overview" && !loading && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {/* Recent Users */}
          <div className="bg-white border border-border-custom rounded-xl overflow-hidden">
            <div className="px-5 py-4 border-b border-border-custom flex items-center justify-between">
              <h3 className="font-semibold font-heading text-text-primary text-sm flex items-center gap-2">
                <svg className="w-4 h-4 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
                Recent Users
              </h3>
              <button onClick={() => setActiveView("users")} className="text-primary text-xs font-medium hover:underline cursor-pointer">View All</button>
            </div>
            <div className="divide-y divide-border-custom">
              {recentUsers.slice(0, 5).map((user) => (
                <div key={user.id} className="px-5 py-3 flex items-center justify-between">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-8 h-8 bg-accent/10 rounded-full flex items-center justify-center shrink-0">
                      <span className="text-accent text-xs font-semibold">{user.firstName[0]}{user.lastName[0]}</span>
                    </div>
                    <div className="min-w-0">
                      <p className="text-text-primary text-sm font-medium truncate">{user.firstName} {user.lastName}</p>
                      <p className="text-text-secondary text-xs truncate">{user.email}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    {user.role === "ADMIN" && (
                      <span className="text-[10px] bg-primary/10 text-primary px-2 py-0.5 rounded-full font-semibold">ADMIN</span>
                    )}
                    <span className="text-text-secondary text-[10px]">{user._count.companies} co.</span>
                  </div>
                </div>
              ))}
              {recentUsers.length === 0 && (
                <div className="px-5 py-8 text-center text-text-secondary text-sm">No users yet</div>
              )}
            </div>
          </div>

          {/* Recent Companies */}
          <div className="bg-white border border-border-custom rounded-xl overflow-hidden">
            <div className="px-5 py-4 border-b border-border-custom flex items-center justify-between">
              <h3 className="font-semibold font-heading text-text-primary text-sm flex items-center gap-2">
                <svg className="w-4 h-4 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
                Recent Companies
              </h3>
              <button onClick={() => setActiveView("companies")} className="text-primary text-xs font-medium hover:underline cursor-pointer">View All</button>
            </div>
            <div className="divide-y divide-border-custom">
              {recentCompanies.slice(0, 5).map((company) => {
                const sc = statusConfig[company.status as keyof typeof statusConfig];
                return (
                  <div key={company.id} className="px-5 py-3 flex items-center justify-between">
                    <div className="flex items-center gap-3 min-w-0">
                      {company.logoUrl ? (
                        <Image src={company.logoUrl} alt={company.name} width={32} height={32} className="w-8 h-8 rounded-lg object-cover border border-border-custom" />
                      ) : (
                        <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center shrink-0">
                          <span className="text-primary text-xs font-bold">{company.name[0]}</span>
                        </div>
                      )}
                      <div className="min-w-0">
                        <p className="text-text-primary text-sm font-medium truncate">{company.name}</p>
                        <p className="text-text-secondary text-xs truncate">{company.city}, {company.region}</p>
                      </div>
                    </div>
                    <span className={`text-[10px] px-2 py-0.5 rounded-full border font-medium ${sc.bg} ${sc.color} ${sc.border}`}>{sc.label}</span>
                  </div>
                );
              })}
              {recentCompanies.length === 0 && (
                <div className="px-5 py-8 text-center text-text-secondary text-sm">No companies yet</div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* COMPANIES VIEW */}
      {activeView === "companies" && (
        <>
          <div className="flex gap-1 bg-white border border-border-custom rounded-xl p-1 mb-5 w-fit">
            {(["PENDING", "APPROVED", "REJECTED"] as const).map((tab) => {
              const sc = statusConfig[tab];
              return (
                <button key={tab} onClick={() => setActiveTab(tab)}
                  className={`px-3 sm:px-4 py-2 rounded-lg text-xs sm:text-sm font-medium cursor-pointer transition-colors ${
                    activeTab === tab ? "bg-primary text-white" : "text-text-secondary hover:text-text-primary hover:bg-gray-50"
                  }`}>
                  {sc.label}
                  {stats && <span className="ml-1 opacity-70">({stats[`${tab.toLowerCase()}Companies` as keyof Stats]})</span>}
                </button>
              );
            })}
          </div>

          {companiesLoading ? (
            <div className="space-y-3">
              {[1, 2, 3].map((i) => (
                <div key={i} className="bg-white border border-border-custom rounded-xl p-5 animate-pulse">
                  <div className="h-5 bg-border-custom rounded w-1/4 mb-3" />
                  <div className="h-4 bg-border-custom rounded w-1/2" />
                </div>
              ))}
            </div>
          ) : companies.length === 0 ? (
            <div className="bg-white border border-border-custom rounded-xl p-10 text-center">
              <div className="w-12 h-12 bg-background-secondary rounded-full flex items-center justify-center mx-auto mb-3">
                <svg className="w-6 h-6 text-text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5" />
                </svg>
              </div>
              <p className="text-text-secondary text-sm">No {activeTab.toLowerCase()} companies</p>
            </div>
          ) : (
            <div className="space-y-3">
              {companies.map((company) => (
                <div key={company.id} className="bg-white border border-border-custom rounded-xl p-4 sm:p-5 hover:shadow-sm transition-shadow">
                  <div className="flex flex-col sm:flex-row sm:items-center gap-3">
                    <div className="flex items-center gap-3 flex-1 min-w-0">
                      {company.logoUrl ? (
                        <Image src={company.logoUrl} alt={company.name} width={44} height={44} className="w-11 h-11 rounded-xl object-cover border border-border-custom shrink-0" />
                      ) : (
                        <div className="w-11 h-11 bg-primary/10 rounded-xl flex items-center justify-center shrink-0">
                          <span className="text-primary font-bold text-sm">{company.name[0]}</span>
                        </div>
                      )}
                      <div className="min-w-0">
                        <h3 className="text-text-primary font-semibold text-sm truncate">{company.name}</h3>
                        <p className="text-text-secondary text-xs">{company.city}, {company.region} &bull; by {company.user.firstName} {company.user.lastName}</p>
                        <p className="text-text-secondary text-[10px] mt-0.5">
                          {new Date(company.createdAt).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <button onClick={() => setSelectedCompany(selectedCompany?.id === company.id ? null : company)}
                        className="px-3 py-1.5 bg-background-secondary border border-border-custom rounded-lg text-text-secondary text-xs hover:text-text-primary cursor-pointer transition-colors">
                        {selectedCompany?.id === company.id ? "Hide" : "Details"}
                      </button>
                      {activeTab === "PENDING" && (
                        <>
                          <button onClick={() => handleAction(company.id, "APPROVED")} disabled={actionLoading === company.id}
                            className="px-3 py-1.5 bg-success/10 border border-success/20 rounded-lg text-success text-xs hover:bg-success/20 cursor-pointer disabled:opacity-50 font-medium transition-colors">
                            {actionLoading === company.id ? "..." : "Approve"}
                          </button>
                          <button onClick={() => setSelectedCompany(company)}
                            className="px-3 py-1.5 bg-danger/10 border border-danger/20 rounded-lg text-danger text-xs hover:bg-danger/20 cursor-pointer font-medium transition-colors">
                            Reject
                          </button>
                        </>
                      )}
                    </div>
                  </div>

                  {selectedCompany?.id === company.id && (
                    <div className="mt-4 pt-4 border-t border-border-custom">
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 text-sm">
                        {[
                          { label: "Description", value: company.description },
                          { label: "Owner", value: company.ownerName },
                          { label: "Email", value: company.email },
                          { label: "Phone", value: company.phone },
                          { label: "Address", value: company.address },
                          { label: "Website", value: company.website || "N/A" },
                          { label: "License #", value: company.licenseNumber, mono: true },
                          { label: "Taxpayer #", value: company.taxpayerNumber, mono: true },
                        ].map((f) => (
                          <div key={f.label}>
                            <p className="text-text-secondary text-xs">{f.label}</p>
                            <p className={`text-text-primary mt-0.5 text-sm ${f.mono ? "font-mono" : ""}`}>{f.value}</p>
                          </div>
                        ))}
                      </div>

                      {activeTab === "PENDING" && (
                        <div className="mt-4 pt-4 border-t border-border-custom">
                          <label className="block text-text-secondary text-xs mb-1.5">Rejection Reason (required to reject)</label>
                          <textarea value={rejectionReason} onChange={(e) => setRejectionReason(e.target.value)} rows={2}
                            className="w-full bg-background-secondary border border-border-custom rounded-xl px-3 py-2 text-text-primary text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary resize-none mb-3"
                            placeholder="Explain why this company is being rejected..." />
                          <div className="flex gap-2">
                            <button onClick={() => handleAction(company.id, "APPROVED")} disabled={actionLoading === company.id}
                              className="px-4 py-2 bg-success hover:bg-success/80 text-white rounded-lg text-sm font-medium cursor-pointer disabled:opacity-50 transition-colors">
                              Approve
                            </button>
                            <button onClick={() => handleAction(company.id, "REJECTED")}
                              disabled={actionLoading === company.id || !rejectionReason.trim()}
                              className="px-4 py-2 bg-danger hover:bg-danger/80 text-white rounded-lg text-sm font-medium cursor-pointer disabled:opacity-50 transition-colors">
                              Reject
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
      )}

      {/* USERS VIEW */}
      {activeView === "users" && (
        <div className="bg-white border border-border-custom rounded-xl overflow-hidden">
          <div className="px-5 py-4 border-b border-border-custom">
            <h3 className="font-semibold font-heading text-text-primary text-sm flex items-center gap-2">
              <svg className="w-4 h-4 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
              </svg>
              All Users ({stats?.totalUsers || 0})
            </h3>
          </div>

          <div className="hidden sm:grid grid-cols-12 gap-4 px-5 py-2.5 bg-background-secondary text-text-secondary text-xs font-medium uppercase tracking-wider border-b border-border-custom">
            <div className="col-span-4">User</div>
            <div className="col-span-3">Email</div>
            <div className="col-span-2">Role</div>
            <div className="col-span-2">Companies</div>
            <div className="col-span-1">Joined</div>
          </div>

          <div className="divide-y divide-border-custom">
            {recentUsers.map((user) => (
              <div key={user.id} className="px-5 py-3 sm:grid sm:grid-cols-12 sm:gap-4 sm:items-center">
                <div className="col-span-4 flex items-center gap-3 mb-1 sm:mb-0">
                  <div className="w-8 h-8 bg-accent/10 rounded-full flex items-center justify-center shrink-0">
                    <span className="text-accent text-xs font-semibold">{user.firstName[0]}{user.lastName[0]}</span>
                  </div>
                  <span className="text-text-primary text-sm font-medium">{user.firstName} {user.lastName}</span>
                </div>
                <div className="col-span-3 text-text-secondary text-sm truncate">{user.email}</div>
                <div className="col-span-2">
                  <span className={`text-[10px] px-2 py-0.5 rounded-full font-semibold ${
                    user.role === "ADMIN" ? "bg-primary/10 text-primary" : "bg-gray-100 text-text-secondary"
                  }`}>{user.role}</span>
                </div>
                <div className="col-span-2 text-text-secondary text-sm">{user._count.companies}</div>
                <div className="col-span-1 text-text-secondary text-xs">
                  {new Date(user.createdAt).toLocaleDateString("en-US", { month: "short", day: "numeric" })}
                </div>
              </div>
            ))}
            {recentUsers.length === 0 && (
              <div className="px-5 py-10 text-center text-text-secondary text-sm">No users found</div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
