"use client";

import { DashboardHero } from "@/components/dashboard/DashboardHero";
import { PortfolioPreviewCard } from "@/components/dashboard/PortfolioPreviewCard";
import { ResumeUploadCard } from "@/components/dashboard/ResumeUploadCard";
import { StatCard } from "@/components/dashboard/StatCard";
import {
  createDashboardStats,
  fallbackPortfolio,
} from "@/components/dashboard/data";
import { useDashboardData } from "@/components/dashboard/useDashboardData";

export default function PortfolioDashboard() {
  const {
    fileInputRef,
    resume,
    resumes,
    portfolio,
    selectedFileName,
    isUploading,
    error,
    handleUploadClick,
    handleFileChange,
  } = useDashboardData();

  const previewPortfolio = portfolio ?? fallbackPortfolio;
  const hasPortfolio = Boolean(portfolio);
  const portfolioLink = previewPortfolio.slug
    ? `https://portifi.ai/${previewPortfolio.slug}`
    : null;
  const stats = createDashboardStats(
    resume,
    resumes.length,
    previewPortfolio,
    hasPortfolio,
  );

  return (
    <div className="mx-auto flex min-h-screen w-full max-w-7xl flex-col gap-6 bg-stone-50 px-4 py-6 sm:px-6 lg:px-8">
      <DashboardHero
        resume={resume}
        resumeCount={resumes.length}
        isUploading={isUploading}
        onUploadClick={handleUploadClick}
      />

      <section className="grid gap-4 sm:grid-cols-3">
        {stats.map((stat) => (
          <StatCard key={stat.label} stat={stat} />
        ))}
      </section>

      <section className="grid gap-6 lg:grid-cols-[0.92fr_1.08fr]">
        <ResumeUploadCard
          fileInputRef={fileInputRef}
          isUploading={isUploading}
          selectedFileName={selectedFileName}
          error={error}
          resume={resume}
          resumes={resumes}
          onUploadClick={handleUploadClick}
          onFileChange={handleFileChange}
        />

        <PortfolioPreviewCard
          portfolio={previewPortfolio}
          hasPortfolio={hasPortfolio}
          portfolioLink={portfolioLink}
        />
      </section>
    </div>
  );
}
