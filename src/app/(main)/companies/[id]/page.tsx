"use client";

import { useEffect, useState, use } from "react";
import Link from "next/link";

interface CompanyImage {
  id: string;
  url: string;
  caption: string | null;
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
  createdAt: string;
  gallery: CompanyImage[];
  user: { firstName: string; lastName: string; avatarUrl: string | null };
}

export default function CompanyDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const [company, setCompany] = useState<Company | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  useEffect(() => {
    async function fetchCompany() {
      try {
        const res = await fetch(`/api/companies/${id}`);
        const data = await res.json();
        setCompany(data.company);
      } catch {
        console.error("Failed to fetch company");
      } finally {
        setLoading(false);
      }
    }
    fetchCompany();
  }, [id]);

  if (loading) {
    return (
      <div className="max-w-5xl mx-auto px-4 py-8 animate-pulse">
        <div className="h-8 bg-surface rounded w-1/3 mb-4" />
        <div className="h-4 bg-surface rounded w-2/3 mb-8" />
        <div className="h-64 bg-surface rounded-xl" />
      </div>
    );
  }

  if (!company) {
    return (
      <div className="max-w-5xl mx-auto px-4 py-16 text-center">
        <h2 className="text-xl font-bold text-text-primary mb-2">
          Company Not Found
        </h2>
        <p className="text-text-secondary mb-4">
          This company doesn&apos;t exist or hasn&apos;t been approved yet.
        </p>
        <Link href="/directory" className="text-primary hover:underline text-sm">
          Back to Directory
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Breadcrumb */}
      <nav className="mb-6 text-sm">
        <Link href="/directory" className="text-text-secondary hover:text-primary">
          Directory
        </Link>
        <span className="text-text-secondary mx-2">/</span>
        <span className="text-text-primary">{company.name}</span>
      </nav>

      {/* Header */}
      <div className="bg-surface border border-border-custom rounded-2xl p-6 sm:p-8 mb-6">
        <div className="flex flex-col sm:flex-row items-start gap-6">
          {company.logoUrl ? (
            <img
              src={company.logoUrl}
              alt={company.name}
              className="w-20 h-20 rounded-xl object-cover border border-border-custom"
            />
          ) : (
            <div className="w-20 h-20 bg-primary/10 rounded-xl flex items-center justify-center">
              <span className="text-primary font-bold text-2xl">
                {company.name[0]}
              </span>
            </div>
          )}
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-2">
              <h1 className="text-2xl font-bold text-text-primary">
                {company.name}
              </h1>
              {company.status === "APPROVED" && (
                <span className="bg-success/10 text-success border border-success/20 text-xs px-2 py-0.5 rounded-full flex items-center gap-1">
                  <svg
                    className="w-3 h-3"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                      clipRule="evenodd"
                    />
                  </svg>
                  Verified
                </span>
              )}
            </div>
            <p className="text-text-secondary text-sm mb-4">
              {company.city}, {company.region} Region
            </p>
            <p className="text-text-primary text-sm leading-relaxed">
              {company.description}
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Contact & Details */}
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-surface border border-border-custom rounded-xl p-6">
            <h3 className="text-text-primary font-semibold text-sm mb-4">
              Contact Information
            </h3>
            <div className="space-y-3">
              <div>
                <p className="text-text-secondary text-xs">Owner</p>
                <p className="text-text-primary text-sm">{company.ownerName}</p>
              </div>
              <div>
                <p className="text-text-secondary text-xs">Email</p>
                <a
                  href={`mailto:${company.email}`}
                  className="text-primary text-sm hover:underline"
                >
                  {company.email}
                </a>
              </div>
              <div>
                <p className="text-text-secondary text-xs">Phone</p>
                <a
                  href={`tel:${company.phone}`}
                  className="text-primary text-sm hover:underline"
                >
                  {company.phone}
                </a>
              </div>
              {company.website && (
                <div>
                  <p className="text-text-secondary text-xs">Website</p>
                  <a
                    href={company.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary text-sm hover:underline"
                  >
                    {company.website}
                  </a>
                </div>
              )}
            </div>
          </div>

          <div className="bg-surface border border-border-custom rounded-xl p-6">
            <h3 className="text-text-primary font-semibold text-sm mb-4">
              Business Details
            </h3>
            <div className="space-y-3">
              <div>
                <p className="text-text-secondary text-xs">Address</p>
                <p className="text-text-primary text-sm">{company.address}</p>
              </div>
              <div>
                <p className="text-text-secondary text-xs">License Number</p>
                <p className="text-text-primary text-sm font-mono">
                  {company.licenseNumber}
                </p>
              </div>
              <div>
                <p className="text-text-secondary text-xs">Taxpayer Number</p>
                <p className="text-text-primary text-sm font-mono">
                  {company.taxpayerNumber}
                </p>
              </div>
              <div>
                <p className="text-text-secondary text-xs">Listed Since</p>
                <p className="text-text-primary text-sm">
                  {new Date(company.createdAt).toLocaleDateString("en-US", {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Gallery */}
        <div className="lg:col-span-2">
          <div className="bg-surface border border-border-custom rounded-xl p-6">
            <h3 className="text-text-primary font-semibold text-sm mb-4">
              Project Gallery
            </h3>
            {company.gallery.length > 0 ? (
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {company.gallery.map((img) => (
                  <button
                    key={img.id}
                    onClick={() => setSelectedImage(img.url)}
                    className="aspect-square rounded-lg overflow-hidden border border-border-custom hover:border-primary/30 cursor-pointer"
                  >
                    <img
                      src={img.url}
                      alt={img.caption || "Project image"}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            ) : (
              <p className="text-text-secondary text-sm text-center py-8">
                No project images uploaded yet
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Image Lightbox */}
      {selectedImage && (
        <div
          className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
        >
          <img
            src={selectedImage}
            alt="Full size"
            className="max-w-full max-h-[90vh] rounded-lg object-contain"
          />
          <button
            onClick={() => setSelectedImage(null)}
            className="absolute top-6 right-6 text-white/80 hover:text-white cursor-pointer"
          >
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
      )}
    </div>
  );
}
