"use client";

import { useState } from "react";
import { Mail, MapPin, Phone, Trash2 } from "lucide-react";
import type { EnquiryRecord, EnquiryStatus } from "@/types";
import { cn } from "@/lib/utils";

interface AdminEnquiriesClientProps {
  initialEnquiries: EnquiryRecord[];
}

const STATUS_BADGE: Record<EnquiryStatus, string> = {
  new: "border-accent/60 bg-accent/15 text-accent",
  contacted: "border-amber-500/50 bg-amber-500/15 text-amber-300",
  completed: "border-emerald-500/50 bg-emerald-500/15 text-emerald-300",
};

export function AdminEnquiriesClient({
  initialEnquiries,
}: AdminEnquiriesClientProps) {
  const [enquiries, setEnquiries] = useState<EnquiryRecord[]>(initialEnquiries);
  const [filter, setFilter] = useState<"all" | EnquiryStatus>("all");
  const [busyId, setBusyId] = useState<string | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);

  const visibleEnquiries =
    filter === "all"
      ? enquiries
      : enquiries.filter((item) => item.status === filter);

  const handleStatusChange = async (id: string, status: EnquiryStatus) => {
    setBusyId(id);
    setMessage(null);
    try {
      const response = await fetch(`/api/admin/enquiries/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      });
      const data = (await response.json().catch(() => ({}))) as {
        enquiry?: EnquiryRecord;
        error?: string;
      };

      if (!response.ok || !data.enquiry) {
        setMessage(data.error || "Failed to update enquiry status.");
        return;
      }

      setEnquiries((prev) =>
        prev.map((e) => (e.id === id ? { ...e, status } : e))
      );
      setMessage(`Enquiry status updated to ${status.toUpperCase()}.`);
    } finally {
      setBusyId(null);
    }
  };

  const handleDeleteConfirmed = async (id: string) => {
    setBusyId(id);
    setMessage(null);
    try {
      const response = await fetch(`/api/admin/enquiries/${id}`, {
        method: "DELETE",
      });
      if (!response.ok) {
        const data = (await response.json().catch(() => ({}))) as {
          error?: string;
        };
        setMessage(data.error || "Failed to delete enquiry.");
        return;
      }

      setEnquiries((prev) => prev.filter((e) => e.id !== id));
      setConfirmDeleteId(null);
      setMessage("Enquiry permanently deleted.");
    } finally {
      setBusyId(null);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-steel-border pb-4">
        <div className="flex flex-wrap gap-2">
          {(["all", "new", "contacted", "completed"] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setFilter(tab)}
              className={cn(
                "border px-3 py-1.5 font-mono text-[11px] tracking-wider uppercase transition-colors",
                filter === tab
                  ? "border-accent bg-accent text-graphite-950 font-semibold"
                  : "border-steel-border bg-graphite-900/60 text-silver-300 hover:border-steel-border-strong"
              )}
            >
              {tab} (
              {tab === "all"
                ? enquiries.length
                : enquiries.filter((e) => e.status === tab).length}
              )
            </button>
          ))}
        </div>

        {message && (
          <p className="font-mono text-xs text-accent" role="status">
            {message}
          </p>
        )}
      </div>

      {visibleEnquiries.length === 0 ? (
        <div className="border border-steel-border bg-graphite-900/40 p-8 text-center text-sm text-silver-400">
          No enquiries match the selected filter.
        </div>
      ) : (
        <div className="space-y-4">
          {visibleEnquiries.map((enquiry) => (
            <article
              key={enquiry.id}
              className="border border-steel-border bg-graphite-900/60 p-5"
            >
              <div className="flex flex-col justify-between gap-4 border-b border-steel-border pb-4 sm:flex-row sm:items-start">
                <div>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <h2 className="font-display text-lg font-semibold text-silver-100">
                      {enquiry.first_name} {enquiry.last_name}
                    </h2>
                    <span
                      className={cn(
                        "border px-2 py-0.5 font-mono text-[10px] uppercase",
                        STATUS_BADGE[enquiry.status]
                      )}
                    >
                      {enquiry.status}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-silver-300">
                    {enquiry.company_name}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <label className="sr-only" htmlFor={`status-${enquiry.id}`}>
                    Status
                  </label>
                  <select
                    id={`status-${enquiry.id}`}
                    value={enquiry.status}
                    disabled={busyId === enquiry.id}
                    onChange={(e) =>
                      handleStatusChange(
                        enquiry.id,
                        e.target.value as EnquiryStatus
                      )
                    }
                    className="h-9 border border-steel-border bg-graphite-950 px-2.5 font-mono text-[11px] text-silver-100 uppercase focus:border-accent focus:outline-none"
                  >
                    <option value="new">New</option>
                    <option value="contacted">Contacted</option>
                    <option value="completed">Completed</option>
                  </select>

                  <button
                    type="button"
                    onClick={() => setConfirmDeleteId(enquiry.id)}
                    aria-label={`Delete enquiry from ${enquiry.first_name}`}
                    className="inline-flex h-9 w-9 items-center justify-center border border-steel-border text-silver-400 transition-colors hover:border-red-500/60 hover:text-red-400"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <dl className="mt-4 grid grid-cols-1 gap-4 text-xs sm:grid-cols-3">
                <div>
                  <dt className="font-mono text-[10px] text-silver-500 uppercase">
                    Interested Product
                  </dt>
                  <dd className="mt-1 font-medium text-silver-100">
                    {enquiry.product_selection}
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-[10px] text-silver-500 uppercase">
                    Required Quantity
                  </dt>
                  <dd className="mt-1 text-silver-200">
                    {enquiry.required_quantity}
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-[10px] text-silver-500 uppercase">
                    Submitted Date
                  </dt>
                  <dd className="mt-1 font-mono text-silver-300">
                    {new Date(enquiry.created_at).toLocaleString()}
                  </dd>
                </div>
              </dl>

              <p className="mt-4 border-l-2 border-steel-border-strong pl-3 text-sm leading-relaxed text-silver-300">
                {enquiry.inquiry_details}
              </p>

              <div className="mt-4 flex flex-wrap gap-4 border-t border-steel-border/70 pt-3 font-mono text-[11px] text-silver-400">
                <a
                  href={`mailto:${enquiry.email}`}
                  className="inline-flex items-center gap-1.5 hover:text-accent"
                >
                  <Mail className="h-3.5 w-3.5 text-accent" />
                  <span>{enquiry.email}</span>
                </a>
                <a
                  href={`tel:${enquiry.phone.replace(/\s+/g, "")}`}
                  className="inline-flex items-center gap-1.5 hover:text-accent"
                >
                  <Phone className="h-3.5 w-3.5 text-accent" />
                  <span>{enquiry.phone}</span>
                </a>
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-silver-500" />
                  <span>{enquiry.delivery_location}</span>
                </span>
              </div>

              {confirmDeleteId === enquiry.id && (
                <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border border-red-500/50 bg-red-950/30 p-3 text-xs">
                  <span className="text-red-200">
                    Confirm permanent deletion of this enquiry from{" "}
                    <strong>{enquiry.company_name}</strong>?
                  </span>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => setConfirmDeleteId(null)}
                      className="border border-steel-border px-3 py-1 font-mono text-[11px] text-silver-200 uppercase"
                    >
                      Cancel
                    </button>
                    <button
                      type="button"
                      disabled={busyId === enquiry.id}
                      onClick={() => handleDeleteConfirmed(enquiry.id)}
                      className="bg-red-600 px-3 py-1 font-mono text-[11px] font-semibold text-white uppercase hover:bg-red-500"
                    >
                      Confirm Delete
                    </button>
                  </div>
                </div>
              )}
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
