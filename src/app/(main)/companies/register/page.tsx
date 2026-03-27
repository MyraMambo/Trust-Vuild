"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

const REGIONS = [
  "Adamawa",
  "Centre",
  "East",
  "Far North",
  "Littoral",
  "North",
  "Northwest",
  "South",
  "Southwest",
  "West",
];

export default function RegisterCompanyPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [uploadingLogo, setUploadingLogo] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [form, setForm] = useState({
    name: "",
    description: "",
    ownerName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    region: "",
    website: "",
    logoUrl: "",
    licenseNumber: "",
    taxpayerNumber: "",
  });

  const handleLogoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploadingLogo(true);
    try {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("folder", "trustbuild/logos");

      const res = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();
      if (res.ok) {
        setForm((prev) => ({ ...prev, logoUrl: data.url }));
      } else {
        setError("Failed to upload logo");
      }
    } catch {
      setError("Failed to upload logo");
    } finally {
      setUploadingLogo(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await fetch("/api/companies", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Failed to register company");
        setLoading(false);
        return;
      }

      setSuccess(true);
      setTimeout(() => router.push("/dashboard"), 2000);
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-16 text-center">
        <div className="w-16 h-16 bg-success/10 rounded-full flex items-center justify-center mx-auto mb-4">
          <svg
            className="w-8 h-8 text-success"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M5 13l4 4L19 7"
            />
          </svg>
        </div>
        <h2 className="text-2xl font-bold text-text-primary mb-2">
          Registration Submitted!
        </h2>
        <p className="text-text-secondary">
          Your company is pending admin review. You&apos;ll be notified once
          it&apos;s approved.
        </p>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-text-primary mb-1">
          Register Your Company
        </h1>
        <p className="text-text-secondary">
          Submit your construction company details for verification and listing
          on TrustBuild
        </p>
      </div>

      <div className="bg-surface border border-border-custom rounded-2xl p-6 sm:p-8">
        {error && (
          <div className="bg-danger/10 border border-danger/20 text-danger rounded-lg p-3 mb-6 text-sm">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Company Logo */}
          <div>
            <label className="block text-text-secondary text-sm mb-2">
              Company Logo
            </label>
            <div className="flex items-center gap-4">
              {form.logoUrl ? (
                <img
                  src={form.logoUrl}
                  alt="Logo preview"
                  className="w-16 h-16 rounded-xl object-cover border border-border-custom"
                />
              ) : (
                <div className="w-16 h-16 bg-background-secondary rounded-xl border border-border-custom border-dashed flex items-center justify-center">
                  <svg
                    className="w-6 h-6 text-text-secondary"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.5}
                      d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                    />
                  </svg>
                </div>
              )}
              <label className="cursor-pointer bg-background-secondary hover:bg-border-custom border border-border-custom text-text-secondary text-sm px-4 py-2 rounded-lg">
                {uploadingLogo ? "Uploading..." : "Upload Logo"}
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleLogoUpload}
                  className="hidden"
                  disabled={uploadingLogo}
                />
              </label>
            </div>
          </div>

          {/* Company Info */}
          <div className="space-y-4">
            <h3 className="text-text-primary font-semibold text-sm border-b border-border-custom pb-2">
              Company Information
            </h3>
            <div>
              <label className="block text-text-secondary text-sm mb-1.5">
                Company Name *
              </label>
              <input
                type="text"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full bg-background-secondary border border-border-custom rounded-lg px-3 py-2.5 text-text-primary text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                placeholder="e.g. Cameroon Construction Ltd"
              />
            </div>
            <div>
              <label className="block text-text-secondary text-sm mb-1.5">
                Description *
              </label>
              <textarea
                required
                rows={4}
                value={form.description}
                onChange={(e) =>
                  setForm({ ...form, description: e.target.value })
                }
                className="w-full bg-background-secondary border border-border-custom rounded-lg px-3 py-2.5 text-text-primary text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary resize-none"
                placeholder="Describe your company, services, and expertise..."
              />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-text-secondary text-sm mb-1.5">
                  License Number *
                </label>
                <input
                  type="text"
                  required
                  value={form.licenseNumber}
                  onChange={(e) =>
                    setForm({ ...form, licenseNumber: e.target.value })
                  }
                  className="w-full bg-background-secondary border border-border-custom rounded-lg px-3 py-2.5 text-text-primary text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                  placeholder="Business license number"
                />
              </div>
              <div>
                <label className="block text-text-secondary text-sm mb-1.5">
                  Taxpayer Number *
                </label>
                <input
                  type="text"
                  required
                  value={form.taxpayerNumber}
                  onChange={(e) =>
                    setForm({ ...form, taxpayerNumber: e.target.value })
                  }
                  className="w-full bg-background-secondary border border-border-custom rounded-lg px-3 py-2.5 text-text-primary text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                  placeholder="Taxpayer identification number"
                />
              </div>
            </div>
          </div>

          {/* Owner & Contact */}
          <div className="space-y-4">
            <h3 className="text-text-primary font-semibold text-sm border-b border-border-custom pb-2">
              Owner & Contact Details
            </h3>
            <div>
              <label className="block text-text-secondary text-sm mb-1.5">
                Owner Full Name *
              </label>
              <input
                type="text"
                required
                value={form.ownerName}
                onChange={(e) =>
                  setForm({ ...form, ownerName: e.target.value })
                }
                className="w-full bg-background-secondary border border-border-custom rounded-lg px-3 py-2.5 text-text-primary text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                placeholder="Full name of company owner"
              />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-text-secondary text-sm mb-1.5">
                  Company Email *
                </label>
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) =>
                    setForm({ ...form, email: e.target.value })
                  }
                  className="w-full bg-background-secondary border border-border-custom rounded-lg px-3 py-2.5 text-text-primary text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                  placeholder="company@example.com"
                />
              </div>
              <div>
                <label className="block text-text-secondary text-sm mb-1.5">
                  Phone *
                </label>
                <input
                  type="tel"
                  required
                  value={form.phone}
                  onChange={(e) =>
                    setForm({ ...form, phone: e.target.value })
                  }
                  className="w-full bg-background-secondary border border-border-custom rounded-lg px-3 py-2.5 text-text-primary text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                  placeholder="+237 6XX XXX XXX"
                />
              </div>
            </div>
            <div>
              <label className="block text-text-secondary text-sm mb-1.5">
                Website (optional)
              </label>
              <input
                type="url"
                value={form.website}
                onChange={(e) =>
                  setForm({ ...form, website: e.target.value })
                }
                className="w-full bg-background-secondary border border-border-custom rounded-lg px-3 py-2.5 text-text-primary text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                placeholder="https://www.yourcompany.com"
              />
            </div>
          </div>

          {/* Location */}
          <div className="space-y-4">
            <h3 className="text-text-primary font-semibold text-sm border-b border-border-custom pb-2">
              Business Address
            </h3>
            <div>
              <label className="block text-text-secondary text-sm mb-1.5">
                Street Address *
              </label>
              <input
                type="text"
                required
                value={form.address}
                onChange={(e) =>
                  setForm({ ...form, address: e.target.value })
                }
                className="w-full bg-background-secondary border border-border-custom rounded-lg px-3 py-2.5 text-text-primary text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                placeholder="Street address"
              />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-text-secondary text-sm mb-1.5">
                  City *
                </label>
                <input
                  type="text"
                  required
                  value={form.city}
                  onChange={(e) =>
                    setForm({ ...form, city: e.target.value })
                  }
                  className="w-full bg-background-secondary border border-border-custom rounded-lg px-3 py-2.5 text-text-primary text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                  placeholder="e.g. Douala"
                />
              </div>
              <div>
                <label className="block text-text-secondary text-sm mb-1.5">
                  Region *
                </label>
                <select
                  required
                  value={form.region}
                  onChange={(e) =>
                    setForm({ ...form, region: e.target.value })
                  }
                  className="w-full bg-background-secondary border border-border-custom rounded-lg px-3 py-2.5 text-text-primary text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                >
                  <option value="">Select region</option>
                  {REGIONS.map((r) => (
                    <option key={r} value={r}>
                      {r}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-primary hover:bg-primary-hover disabled:opacity-50 text-white py-3 rounded-lg text-sm font-medium cursor-pointer"
          >
            {loading ? "Submitting..." : "Submit for Review"}
          </button>
        </form>
      </div>
    </div>
  );
}
