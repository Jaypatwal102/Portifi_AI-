import Link from "next/link";
import { ArrowUpRight, UploadCloud } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { StoredResume } from "./types";

type DashboardHeroProps = {
  resume: StoredResume | null;
  resumeCount: number;
  isUploading: boolean;
  onUploadClick: () => void;
};

export function DashboardHero({
  resume,
  resumeCount,
  isUploading,
  onUploadClick,
}: DashboardHeroProps) {
  return (
    <section className="grid gap-4 lg:grid-cols-[1.35fr_0.85fr]">
      <div className="rounded-[28px] border border-stone-200 bg-white p-7 shadow-sm">
        <span className="inline-flex rounded-full border border-stone-200 bg-stone-50 px-3 py-1 text-xs font-medium uppercase tracking-[0.22em] text-stone-500">
          Dashboard
        </span>
        <h1 className="mt-5 max-w-2xl text-3xl font-semibold tracking-tight text-stone-900 sm:text-4xl">
          A simple place to manage your resume and keep your portfolio moving.
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-6 text-stone-600 sm:text-base">
          Upload your resumes, keep the latest version connected, and review the
          current portfolio direction without digging through a crowded screen.
        </p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <Button
            className="h-11 bg-stone-900 px-5 text-white hover:bg-stone-800"
            onClick={onUploadClick}
            disabled={isUploading}
          >
            <UploadCloud />
            {isUploading ? "Uploading..." : "Upload Resume"}
          </Button>
          <Button asChild variant="outline" className="h-11 border-stone-200">
            <Link href="/portfolio">
              Open Portfolio
              <ArrowUpRight />
            </Link>
          </Button>
        </div>
      </div>

      <div className="rounded-[28px] border border-stone-200 bg-stone-950 p-6 text-stone-50 shadow-sm">
        <p className="text-sm text-stone-300">Latest resume</p>
        <p className="mt-3 text-xl font-semibold">
          {resume ? resume.originalFilename : "No resume uploaded yet"}
        </p>
        <div className="mt-6 space-y-3">
          <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
            <span className="text-sm text-stone-300">Storage</span>
            <span className="text-sm font-medium text-white">Cloudinary</span>
          </div>
          <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
            <span className="text-sm text-stone-300">Database</span>
            <span className="text-sm font-medium text-white">
              {resumeCount > 0 ? `${resumeCount} saved` : "Pending"}
            </span>
          </div>
          <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
            <span className="text-sm text-stone-300">Updated</span>
            <span className="text-sm font-medium text-white">
              {resume ? new Date(resume.uploadedAt).toLocaleDateString() : "Today"}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
