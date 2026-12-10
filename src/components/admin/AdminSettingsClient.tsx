"use client";

import { useState, type FormEvent } from "react";
import { Save } from "lucide-react";
import { MagneticButton } from "@/components/ui/MagneticButton";
import type { CompanySettingsRecord } from "@/types";

interface AdminSettingsClientProps {
  initialSettings: CompanySettingsRecord;
}

export function AdminSettingsClient({
  initialSettings,
}: AdminSettingsClientProps) {
  const [form, setForm] = useState<CompanySettingsRecord>(initialSettings);
  const [saving, setSaving] = useState(false);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setStatusMsg(null);
    setErrorMsg(null);

    try {
      const res = await fetch("/api/admin/settings", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = (await res.json().catch(() => ({}))) as {
        companySettings?: CompanySettingsRecord;
        error?: string;
      };

      if (!res.ok || !data.companySettings) {
        setErrorMsg(data.error || "Failed to update company settings.");
        return;
      }

      setForm(data.companySettings);
      setStatusMsg("Company settings saved and public cache refreshed.");
    } catch {
      setErrorMsg("Network error saving company settings.");
    } finally {
      setSaving(false);
    }
  };

  const fieldCls =
    "mt-1.5 h-11 w-full border border-steel-border bg-graphite-950 px-3 text-sm text-silver-100 focus:border-accent focus:outline-none";

  return (
    <form
      onSubmit={handleSubmit}
      className="max-w-3xl space-y-6 border border-steel-border bg-graphite-900/60 p-6"
    >
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label className="block font-mono text-[10px] tracking-[0.14em] text-silver-400 uppercase">
            Company Name *
          </label>
          <input
            type="text"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className={fieldCls}
          />
        </div>
        <div>
          <label className="block font-mono text-[10px] tracking-[0.14em] text-silver-400 uppercase">
            GST Number
          </label>
          <input
            type="text"
            value={form.gst_number}
            onChange={(e) => setForm({ ...form, gst_number: e.target.value })}
            className={fieldCls}
          />
        </div>
        <div>
          <label className="block font-mono text-[10px] tracking-[0.14em] text-silver-400 uppercase">
            Phone
          </label>
          <input
            type="text"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            className={fieldCls}
          />
        </div>
        <div>
          <label className="block font-mono text-[10px] tracking-[0.14em] text-silver-400 uppercase">
            Email *
          </label>
          <input
            type="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            className={fieldCls}
          />
        </div>
        <div>
          <label className="block font-mono text-[10px] tracking-[0.14em] text-silver-400 uppercase">
            Business Hours
          </label>
          <input
            type="text"
            value={form.business_hours}
            onChange={(e) =>
              setForm({ ...form, business_hours: e.target.value })
            }
            className={fieldCls}
          />
        </div>
        <div>
          <label className="block font-mono text-[10px] tracking-[0.14em] text-silver-400 uppercase">
            Instagram Handle
          </label>
          <input
            type="text"
            value={form.instagram_handle}
            onChange={(e) =>
              setForm({ ...form, instagram_handle: e.target.value })
            }
            className={fieldCls}
          />
        </div>
      </div>

      <div>
        <label className="block font-mono text-[10px] tracking-[0.14em] text-silver-400 uppercase">
          Registered Address
        </label>
        <input
          type="text"
          value={form.address}
          onChange={(e) => setForm({ ...form, address: e.target.value })}
          className={fieldCls}
        />
      </div>

      <div>
        <label className="block font-mono text-[10px] tracking-[0.14em] text-silver-400 uppercase">
          Tagline
        </label>
        <input
          type="text"
          value={form.tagline}
          onChange={(e) => setForm({ ...form, tagline: e.target.value })}
          className={fieldCls}
        />
      </div>

      <div>
        <label className="block font-mono text-[10px] tracking-[0.14em] text-silver-400 uppercase">
          Footer Tagline
        </label>
        <input
          type="text"
          value={form.footer_tagline}
          onChange={(e) => setForm({ ...form, footer_tagline: e.target.value })}
          className={fieldCls}
        />
      </div>

      <div>
        <label className="block font-mono text-[10px] tracking-[0.14em] text-silver-400 uppercase">
          Hero Supporting Copy
        </label>
        <textarea
          rows={3}
          value={form.hero_subheadline}
          onChange={(e) =>
            setForm({ ...form, hero_subheadline: e.target.value })
          }
          className="mt-1.5 w-full border border-steel-border bg-graphite-950 p-3 text-sm text-silver-100 focus:border-accent focus:outline-none"
        />
      </div>

      {errorMsg && (
        <p className="text-xs text-red-400" role="alert">
          {errorMsg}
        </p>
      )}
      {statusMsg && (
        <p className="text-xs text-emerald-400" role="status">
          {statusMsg}
        </p>
      )}

      <MagneticButton
        type="submit"
        variant="primary"
        size="md"
        disabled={saving}
      >
        <Save className="h-4 w-4" />
        <span>{saving ? "SAVING..." : "SAVE COMPANY SETTINGS"}</span>
      </MagneticButton>
    </form>
  );
}
