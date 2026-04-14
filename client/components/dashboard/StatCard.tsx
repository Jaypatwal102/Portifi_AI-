import { Card, CardContent } from "@/components/ui/card";
import type { DashboardStat } from "./types";

type StatCardProps = {
  stat: DashboardStat;
};

export function StatCard({ stat }: StatCardProps) {
  return (
    <Card className="border-stone-200 bg-white py-0 shadow-sm">
      <CardContent className="flex items-start justify-between gap-4 px-5 py-5">
        <div className="space-y-1">
          <p className="text-sm text-stone-500">{stat.label}</p>
          <p className="text-2xl font-semibold text-stone-900">{stat.value}</p>
          <p className="text-sm text-stone-600">{stat.note}</p>
        </div>
        <div className="rounded-2xl bg-stone-100 p-3 text-stone-700">
          <stat.icon className="size-5" />
        </div>
      </CardContent>
    </Card>
  );
}
