"use client";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { PenSquare, Sparkles, WandSparkles } from "lucide-react";
import { useEffect, useState } from "react";

type PortfolioPreview = {
  title: string;
  role: string;
  summary: string;
  skills: string[];
  status: "Draft" | "Published";
  completion: number;
  slug?: string;
};

const portfolioStorageKey = "portifi.portfolio-preview";

const emptyPortfolio: PortfolioPreview = {
  title: "No portfolio draft yet",
  role: "Start with your resume",
  summary:
    "Your portfolio workspace will look much better once you upload a resume from the dashboard. We will use it as the starting point for your personal story.",
  skills: ["Headline", "Experience", "Projects"],
  status: "Draft",
  completion: 0,
};

export default function Portfolio() {
  const [portfolio, setPortfolio] = useState<PortfolioPreview>(emptyPortfolio);

  useEffect(() => {
    const storedPortfolio = localStorage.getItem(portfolioStorageKey);

    if (!storedPortfolio) return;

    try {
      setPortfolio(JSON.parse(storedPortfolio) as PortfolioPreview);
    } catch {
      localStorage.removeItem(portfolioStorageKey);
    }
  }, []);

  return (
    <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-6 sm:px-6 lg:px-8">
      <Card className="border-stone-200/80 bg-[linear-gradient(135deg,#ffffff_0%,#fff7ed_100%)] shadow-sm">
        <CardHeader className="gap-3">
          <CardTitle className="text-2xl text-stone-900">
            Portfolio workspace
          </CardTitle>
          <CardDescription className="max-w-2xl text-sm leading-6 text-stone-600">
            This is a light editing surface for the current portfolio draft.
            It reflects the small preview saved from the dashboard and gives the
            user a clear place to continue.
          </CardDescription>
        </CardHeader>
        <CardContent className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="rounded-[28px] bg-stone-950 p-6 text-stone-50">
            <div className="flex items-center justify-between">
              <span className="rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs uppercase tracking-[0.2em] text-orange-100">
                {portfolio.status}
              </span>
              <span className="text-sm text-stone-300">
                {portfolio.completion}% complete
              </span>
            </div>
            <h1 className="mt-6 text-3xl font-semibold">{portfolio.title}</h1>
            <p className="mt-2 text-stone-300">{portfolio.role}</p>
            <p className="mt-6 max-w-2xl text-sm leading-7 text-stone-300">
              {portfolio.summary}
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {portfolio.skills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-stone-200"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          <div className="grid gap-4">
            <Card className="border-stone-200">
              <CardContent className="flex items-start gap-4 px-5 py-5">
                <div className="rounded-2xl bg-orange-100 p-3 text-orange-600">
                  <WandSparkles className="size-5" />
                </div>
                <div>
                  <p className="font-semibold text-stone-900">
                    Next best step
                  </p>
                  <p className="mt-1 text-sm leading-6 text-stone-600">
                    Refine your summary, add featured projects, and choose the
                    sections you want visible before publishing.
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card className="border-stone-200">
              <CardContent className="flex items-start gap-4 px-5 py-5">
                <div className="rounded-2xl bg-emerald-100 p-3 text-emerald-600">
                  <Sparkles className="size-5" />
                </div>
                <div>
                  <p className="font-semibold text-stone-900">
                    Suggested sections
                  </p>
                  <p className="mt-1 text-sm leading-6 text-stone-600">
                    About, experience, case studies, skills, and contact are a
                    strong default mix for most professional portfolios.
                  </p>
                </div>
              </CardContent>
            </Card>

            <Button className="h-11 bg-orange-600 text-white hover:bg-orange-700">
              <PenSquare />
              Continue Editing
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
