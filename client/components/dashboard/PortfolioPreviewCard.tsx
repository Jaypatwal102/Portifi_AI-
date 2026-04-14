import Link from "next/link";
import { ArrowUpRight, CheckCircle2, Clock3, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import type { PortfolioPreview } from "./types";

type PortfolioPreviewCardProps = {
  portfolio: PortfolioPreview;
  hasPortfolio: boolean;
  portfolioLink: string | null;
};

export function PortfolioPreviewCard({
  portfolio,
  hasPortfolio,
  portfolioLink,
}: PortfolioPreviewCardProps) {
  return (
    <Card className="border-stone-200 bg-white py-0 shadow-sm">
      <CardHeader className="gap-3 py-6">
        <CardTitle className="text-xl text-stone-900">
          Portfolio preview
        </CardTitle>
        <CardDescription className="text-sm leading-6 text-stone-600">
          {hasPortfolio
            ? "A small preview of the current portfolio draft."
            : "No portfolio draft exists yet, so this card shows a clean starting point instead."}
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4 pb-6">
        <div className="overflow-hidden rounded-[28px] border border-stone-200 bg-stone-950 text-stone-50">
          <div className="border-b border-white/10 px-6 py-5">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs uppercase tracking-[0.24em] text-stone-400">
                  {hasPortfolio ? "Existing portfolio" : "Suggested preview"}
                </p>
                <h2 className="mt-3 text-2xl font-semibold">{portfolio.title}</h2>
                <p className="mt-2 text-sm text-stone-300">{portfolio.role}</p>
              </div>
              <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium uppercase tracking-[0.16em] text-white">
                {portfolio.status}
              </span>
            </div>
          </div>

          <div className="grid gap-5 px-6 py-6 md:grid-cols-[1.15fr_0.85fr]">
            <div className="space-y-4">
              <p className="text-sm leading-6 text-stone-300">
                {portfolio.summary}
              </p>
              <div className="flex flex-wrap gap-2">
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

            <div className="rounded-[24px] border border-white/10 bg-white/5 p-4">
              <div className="flex items-center justify-between">
                <span className="text-sm text-stone-300">Completion</span>
                <span className="text-sm font-medium text-white">
                  {portfolio.completion}%
                </span>
              </div>
              <div className="mt-3 h-2 rounded-full bg-white/10">
                <div
                  className="h-2 rounded-full bg-white"
                  style={{ width: `${portfolio.completion}%` }}
                />
              </div>
              <div className="mt-5 space-y-3 text-sm text-stone-300">
                <div className="flex items-center gap-2">
                  <Clock3 className="size-4 text-stone-400" />
                  Keep your latest resume attached
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="size-4 text-stone-400" />
                  Review your headline and projects
                </div>
                <div className="flex items-center gap-2">
                  <Sparkles className="size-4 text-stone-400" />
                  Publish when the story is ready
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row">
          {portfolioLink ? (
            <Button asChild className="bg-stone-900 text-white hover:bg-stone-800">
              <a href={portfolioLink} target="_blank" rel="noreferrer">
                View live portfolio
                <ArrowUpRight />
              </a>
            </Button>
          ) : (
            <Button disabled className="bg-stone-900 text-white">
              Live URL appears after publish
            </Button>
          )}
          <Button asChild variant="outline" className="border-stone-200">
            <Link href="/portfolio">Edit portfolio</Link>
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
