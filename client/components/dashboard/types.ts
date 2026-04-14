import type { ComponentType } from "react";

export type ResumeStatus = "UPLOADED" | "PARSED" | "FAILED";

export type StoredResume = {
  id?: string;
  url: string;
  publicId: string;
  originalFilename: string;
  fileType?: string;
  fileHash?: string;
  status?: ResumeStatus;
  uploadedAt: string;
};

export type ResumeApiItem = {
  id: string;
  originalFilename: string;
  fileUrl: string;
  fileType: string;
  fileHash: string;
  status: ResumeStatus;
  uploadedAt: string;
};

export type PortfolioPreview = {
  title: string;
  role: string;
  summary: string;
  skills: string[];
  status: "Draft" | "Published";
  completion: number;
  slug?: string;
};

export type DashboardStat = {
  label: string;
  value: string;
  note: string;
  icon: ComponentType<{ className?: string }>;
};
