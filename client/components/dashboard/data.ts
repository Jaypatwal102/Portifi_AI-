import { Briefcase, FileText, Sparkles } from "lucide-react";
import type { DashboardStat, PortfolioPreview, StoredResume } from "./types";

export const resumeStorageKey = "portifi.resume";
export const resumesStorageKey = "portifi.resumes";
export const portfolioStorageKey = "portifi.portfolio-preview";

export const fallbackPortfolio: PortfolioPreview = {
  title: "Your portfolio is ready to take shape",
  role: "AI portfolio starter",
  summary:
    "Upload a resume and Portifi will use it as the foundation for a cleaner headline, stronger experience blocks, and a shareable first draft.",
  skills: ["Resume parsing", "Portfolio copy", "Personal branding"],
  status: "Draft",
  completion: 18,
};

export const defaultPortfolioFromResume = (
  resumeName: string,
): PortfolioPreview => ({
  title: "Resume-backed portfolio draft",
  role: "Professional portfolio",
  summary: `Built from ${resumeName}. Add a few highlighted projects, tighten your summary, and publish when the story feels right.`,
  skills: ["Experience", "Projects", "Education"],
  status: "Draft",
  completion: 62,
  slug: "your-portfolio",
});

export function createDashboardStats(
  resume: StoredResume | null,
  resumeCount: number,
  portfolio: PortfolioPreview,
  hasPortfolio: boolean,
): DashboardStat[] {
  return [
    {
      label: "Portfolio completion",
      value: `${portfolio.completion}%`,
      note: hasPortfolio ? "Ready for polish" : "Waiting for your resume",
      icon: Sparkles,
    },
    {
      label: "Resumes stored",
      value: `${resumeCount}`,
      note: resume ? "Saved to Cloudinary and database" : "Upload your first version",
      icon: FileText,
    },
    {
      label: "Share readiness",
      value: portfolio.status,
      note: hasPortfolio ? "Draft can be reviewed" : "A starter draft will appear here",
      icon: Briefcase,
    },
  ];
}
