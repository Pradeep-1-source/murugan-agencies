"use client";

import { AlertTriangle, CheckCircle2, Globe, Info } from "lucide-react";
import type { SeoDiagnosticReport } from "@/lib/seo";
import { cn } from "@/lib/utils";

interface SeoLivePreviewProps {
  report: SeoDiagnosticReport;
  heading?: string;
}

export function SeoLivePreview({
  report,
  heading = "Live Google Search Preview",
}: SeoLivePreviewProps) {
  const titleOptimal =
    report.titleLength >= 30 && report.titleLength <= 60;
  const descOptimal =
    report.descriptionLength >= 70 && report.descriptionLength <= 160;

  return (
    <div className="space-y-5 border border-steel-border bg-graphite-900/60 p-5">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-steel-border pb-3">
        <p className="font-mono text-[11px] tracking-[0.16em] text-accent uppercase">
          {heading}
        </p>
        <div className="flex flex-wrap gap-2 font-mono text-[10px]">
          <span
            className={cn(
              "border px-2 py-0.5 uppercase",
              titleOptimal
                ? "border-emerald-500/40 text-emerald-300"
                : "border-amber-500/40 text-amber-300"
            )}
          >
            Title: {report.titleLength}/60 chars
          </span>
          <span
            className={cn(
              "border px-2 py-0.5 uppercase",
              descOptimal
                ? "border-emerald-500/40 text-emerald-300"
                : "border-amber-500/40 text-amber-300"
            )}
          >
            Meta: {report.descriptionLength}/160 chars
          </span>
        </div>
      </div>

      {/* Simulated Search Snippet Card */}
      <div className="rounded-[2px] border border-steel-border bg-[#0d1014] p-4">
        <div className="flex items-center gap-2 text-xs text-silver-400">
          <Globe className="h-3.5 w-3.5 text-silver-500" />
          <span className="truncate font-mono text-[11px]">
            {report.previewUrl}
          </span>
        </div>
        <p className="mt-1.5 line-clamp-1 text-lg font-medium text-[#8ab4f8]">
          {report.previewTitle}
        </p>
        <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-silver-300">
          {report.previewDescription}
        </p>
      </div>

      {/* Diagnostics */}
      <div className="space-y-3 text-xs">
        {report.duplicateTitles.length > 0 && (
          <div className="flex items-start gap-2 border-l-2 border-red-500 bg-red-950/25 p-3 text-red-200">
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-red-400" />
            <div>
              <p className="font-semibold">Duplicate SEO Title Detected</p>
              <p className="mt-0.5 text-red-300/90">
                Shared with: {report.duplicateTitles.join(", ")}
              </p>
            </div>
          </div>
        )}

        {report.duplicateSlugs.length > 0 && (
          <div className="flex items-start gap-2 border-l-2 border-red-500 bg-red-950/25 p-3 text-red-200">
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-red-400" />
            <div>
              <p className="font-semibold">Duplicate Slug Detected</p>
              <p className="mt-0.5 text-red-300/90">
                Collides with: {report.duplicateSlugs.join(", ")}
              </p>
            </div>
          </div>
        )}

        {report.missingFields.length > 0 ? (
          <div className="flex items-start gap-2 border-l-2 border-amber-500 bg-amber-950/20 p-3 text-amber-100">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
            <div>
              <p className="font-semibold">Missing Recommended SEO Fields</p>
              <p className="mt-0.5 text-amber-200/80">
                {report.missingFields.join(", ")}
              </p>
            </div>
          </div>
        ) : (
          <div className="flex items-center gap-2 border-l-2 border-emerald-500 bg-emerald-950/20 p-3 text-emerald-200">
            <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
            <span>Core SEO fields are populated cleanly.</span>
          </div>
        )}

        {report.suggestions.length > 0 && (
          <ul className="space-y-1.5 border-t border-steel-border pt-3 text-silver-400">
            {report.suggestions.map((tip) => (
              <li key={tip} className="flex items-start gap-2">
                <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-accent" />
                <span>{tip}</span>
              </li>
            ))}
          </ul>
        )}

        <p className="font-mono text-[10px] text-silver-500">
          Note: Diagnostics assist metadata clarity and technical structure; they
          do not guarantee specific search engine rankings.
        </p>
      </div>
    </div>
  );
}
