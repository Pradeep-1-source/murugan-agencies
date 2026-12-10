"use client";

import { useMemo, useState, type ChangeEvent, type FormEvent } from "react";
import { ImagePlus, Save, Sparkles } from "lucide-react";
import { SeoLivePreview } from "@/components/admin/SeoLivePreview";
import { MagneticButton } from "@/components/ui/MagneticButton";
import {
  analyzeGlobalSeo,
  analyzeProductSeo,
  buildProductSeoDefaults,
  getSiteOrigin,
} from "@/lib/seo";
import type { SeoSettingsRecord, SupabaseProduct } from "@/types";
import { cn } from "@/lib/utils";

interface AdminSeoClientProps {
  initialSeo: SeoSettingsRecord;
  initialProducts: SupabaseProduct[];
}

export function AdminSeoClient({
  initialSeo,
  initialProducts,
}: AdminSeoClientProps) {
  const [tab, setTab] = useState<"global" | "products">("global");
  const [globalSeo, setGlobalSeo] = useState<SeoSettingsRecord>(initialSeo);
  const [globalKeywordsText, setGlobalKeywordsText] = useState(
    initialSeo.keywords.join(", ")
  );

  const [products, setProducts] = useState<SupabaseProduct[]>(initialProducts);
  const [selectedProductId, setSelectedProductId] = useState<string>(
    initialProducts[0]?.id || ""
  );

  const selectedProduct = useMemo(
    () => products.find((p) => p.id === selectedProductId) ?? products[0],
    [products, selectedProductId]
  );

  const [saving, setSaving] = useState(false);
  const [uploadingField, setUploadingField] = useState<string | null>(null);
  const [notice, setNotice] = useState<{
    type: "ok" | "err";
    text: string;
  } | null>(null);

  const origin = getSiteOrigin(globalSeo);

  const globalReport = useMemo(
    () =>
      analyzeGlobalSeo(
        {
          ...globalSeo,
          keywords: globalKeywordsText
            .split(",")
            .map((k) => k.trim())
            .filter(Boolean),
        },
        origin
      ),
    [globalSeo, globalKeywordsText, origin]
  );

  const productReport = useMemo(() => {
    if (!selectedProduct) return null;
    return analyzeProductSeo(selectedProduct, products, origin);
  }, [selectedProduct, products, origin]);

  const analyticsValid = /^G-[A-Z0-9]{4,20}$/i.test(
    globalSeo.google_analytics_id.trim()
  );

  const handleImageUpload = async (
    e: ChangeEvent<HTMLInputElement>,
    field: "default_og_image" | "twitter_card_image" | "organization_logo" | "product_social"
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploadingField(field);
    setNotice(null);

    try {
      const fd = new FormData();
      fd.append("folder", "seo");
      fd.append("file", file);

      const res = await fetch("/api/admin/upload", {
        method: "POST",
        body: fd,
      });
      const data = (await res.json().catch(() => ({}))) as {
        uploaded?: { url: string; alt: string }[];
        error?: string;
      };
      const uploaded = data.uploaded?.[0];

      if (!res.ok || !uploaded) {
        setNotice({
          type: "err",
          text: data.error || "Image upload failed.",
        });
        return;
      }

      if (field === "product_social" && selectedProduct) {
        setProducts((prev) =>
          prev.map((p) =>
            p.id === selectedProduct.id
              ? { ...p, social_image: uploaded.url }
              : p
          )
        );
      } else if (field !== "product_social") {
        setGlobalSeo((prev) => ({ ...prev, [field]: uploaded.url }));
      }
      setNotice({ type: "ok", text: "SEO image uploaded cleanly." });
    } finally {
      setUploadingField(null);
      e.target.value = "";
    }
  };

  const handleSaveGlobal = async (e: FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setNotice(null);

    try {
      const res = await fetch("/api/admin/seo", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          mode: "global",
          ...globalSeo,
          keywords: globalKeywordsText
            .split(",")
            .map((k) => k.trim())
            .filter(Boolean),
        }),
      });
      const data = (await res.json().catch(() => ({}))) as {
        seoSettings?: SeoSettingsRecord;
        error?: string;
      };

      if (!res.ok || !data.seoSettings) {
        setNotice({
          type: "err",
          text: data.error || "Failed to save global SEO settings.",
        });
        return;
      }

      setGlobalSeo(data.seoSettings);
      setNotice({
        type: "ok",
        text: "Global Website SEO, Analytics Prep, and metadata updated.",
      });
    } finally {
      setSaving(false);
    }
  };

  const handleSaveProductSeo = async (e: FormEvent) => {
    e.preventDefault();
    if (!selectedProduct) return;

    setSaving(true);
    setNotice(null);

    try {
      const res = await fetch("/api/admin/seo", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          mode: "product",
          productId: selectedProduct.id,
          seo_title: selectedProduct.seo_title,
          meta_description: selectedProduct.meta_description,
          seo_slug: selectedProduct.seo_slug,
          focus_keyword: selectedProduct.focus_keyword,
          secondary_keywords: selectedProduct.secondary_keywords,
          canonical_url: selectedProduct.canonical_url,
          og_title: selectedProduct.og_title,
          og_description: selectedProduct.og_description,
          social_image: selectedProduct.social_image,
          social_image_alt: selectedProduct.social_image_alt,
          robots_index: selectedProduct.robots_index,
        }),
      });
      const data = (await res.json().catch(() => ({}))) as {
        product?: SupabaseProduct;
        error?: string;
      };

      if (!res.ok || !data.product) {
        setNotice({
          type: "err",
          text: data.error || "Failed to update product SEO.",
        });
        return;
      }

      const updated = data.product;
      setProducts((prev) =>
        prev.map((p) => (p.id === updated.id ? updated : p))
      );
      setNotice({
        type: "ok",
        text: `Saved SEO metadata for "${updated.name}".`,
      });
    } finally {
      setSaving(false);
    }
  };

  const inputCls =
    "mt-1.5 h-10 w-full border border-steel-border bg-graphite-950 px-3 text-sm text-silver-100 placeholder:text-silver-500 focus:border-accent focus:outline-none";

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center gap-2 border-b border-steel-border pb-4">
        <button
          type="button"
          onClick={() => {
            setTab("global");
            setNotice(null);
          }}
          className={cn(
            "border px-4 py-2 font-mono text-xs tracking-wider uppercase",
            tab === "global"
              ? "border-accent bg-accent font-semibold text-graphite-950"
              : "border-steel-border bg-graphite-900/60 text-silver-300 hover:border-steel-border-strong"
          )}
        >
          Global Website SEO &amp; Analytics
        </button>
        <button
          type="button"
          onClick={() => {
            setTab("products");
            setNotice(null);
          }}
          className={cn(
            "border px-4 py-2 font-mono text-xs tracking-wider uppercase",
            tab === "products"
              ? "border-accent bg-accent font-semibold text-graphite-950"
              : "border-steel-border bg-graphite-900/60 text-silver-300 hover:border-steel-border-strong"
          )}
        >
          Individual Product SEO ({products.length})
        </button>
      </div>

      {notice && (
        <div
          role="status"
          className={cn(
            "border-l-2 p-3.5 text-xs",
            notice.type === "ok"
              ? "border-emerald-500 bg-emerald-950/25 text-emerald-200"
              : "border-red-500 bg-red-950/30 text-red-200"
          )}
        >
          {notice.text}
        </div>
      )}

      {tab === "global" ? (
        <div className="grid grid-cols-1 gap-8 xl:grid-cols-12">
          <form
            onSubmit={handleSaveGlobal}
            className="space-y-5 border border-steel-border bg-graphite-900/60 p-6 xl:col-span-7"
          >
            <div>
              <label className="block font-mono text-[10px] tracking-[0.14em] text-silver-400 uppercase">
                Website SEO Title *
              </label>
              <input
                type="text"
                required
                value={globalSeo.site_title}
                onChange={(e) =>
                  setGlobalSeo({ ...globalSeo, site_title: e.target.value })
                }
                className={inputCls}
              />
            </div>

            <div>
              <label className="block font-mono text-[10px] tracking-[0.14em] text-silver-400 uppercase">
                Website Meta Description
              </label>
              <textarea
                rows={3}
                value={globalSeo.meta_description}
                onChange={(e) =>
                  setGlobalSeo({
                    ...globalSeo,
                    meta_description: e.target.value,
                  })
                }
                className="mt-1.5 w-full border border-steel-border bg-graphite-950 p-3 text-sm text-silver-100 focus:border-accent focus:outline-none"
              />
            </div>

            <div>
              <label className="block font-mono text-[10px] tracking-[0.14em] text-silver-400 uppercase">
                Website Keywords (Comma-Separated)
              </label>
              <input
                type="text"
                value={globalKeywordsText}
                onChange={(e) => setGlobalKeywordsText(e.target.value)}
                className={inputCls}
              />
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="block font-mono text-[10px] tracking-[0.14em] text-silver-400 uppercase">
                  Canonical URL
                </label>
                <input
                  type="text"
                  value={globalSeo.canonical_url}
                  onChange={(e) =>
                    setGlobalSeo({
                      ...globalSeo,
                      canonical_url: e.target.value,
                    })
                  }
                  placeholder="https://muruganagencies.com"
                  className={inputCls}
                />
              </div>
              <div>
                <label className="block font-mono text-[10px] tracking-[0.14em] text-silver-400 uppercase">
                  Organization Name *
                </label>
                <input
                  type="text"
                  required
                  value={globalSeo.organization_name}
                  onChange={(e) =>
                    setGlobalSeo({
                      ...globalSeo,
                      organization_name: e.target.value,
                    })
                  }
                  className={inputCls}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="block font-mono text-[10px] tracking-[0.14em] text-silver-400 uppercase">
                  Open Graph Title
                </label>
                <input
                  type="text"
                  value={globalSeo.og_title}
                  onChange={(e) =>
                    setGlobalSeo({ ...globalSeo, og_title: e.target.value })
                  }
                  className={inputCls}
                />
              </div>
              <div>
                <label className="block font-mono text-[10px] tracking-[0.14em] text-silver-400 uppercase">
                  Default Open Graph Image
                </label>
                <div className="mt-1.5 flex gap-2">
                  <input
                    type="text"
                    value={globalSeo.default_og_image}
                    onChange={(e) =>
                      setGlobalSeo({
                        ...globalSeo,
                        default_og_image: e.target.value,
                      })
                    }
                    className="h-10 flex-1 border border-steel-border bg-graphite-950 px-3 text-xs text-silver-100 focus:border-accent focus:outline-none"
                  />
                  <label className="inline-flex cursor-pointer items-center border border-steel-border px-2.5 text-silver-300 hover:border-accent">
                    <ImagePlus className="h-4 w-4" />
                    <input
                      type="file"
                      accept="image/*"
                      disabled={uploadingField !== null}
                      onChange={(e) => handleImageUpload(e, "default_og_image")}
                      className="sr-only"
                    />
                  </label>
                </div>
              </div>
            </div>

            <div>
              <label className="block font-mono text-[10px] tracking-[0.14em] text-silver-400 uppercase">
                Open Graph Description
              </label>
              <textarea
                rows={2}
                value={globalSeo.og_description}
                onChange={(e) =>
                  setGlobalSeo({ ...globalSeo, og_description: e.target.value })
                }
                className="mt-1.5 w-full border border-steel-border bg-graphite-950 p-3 text-sm text-silver-100 focus:border-accent focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="block font-mono text-[10px] tracking-[0.14em] text-silver-400 uppercase">
                  Twitter Card Image
                </label>
                <div className="mt-1.5 flex gap-2">
                  <input
                    type="text"
                    value={globalSeo.twitter_card_image}
                    onChange={(e) =>
                      setGlobalSeo({
                        ...globalSeo,
                        twitter_card_image: e.target.value,
                      })
                    }
                    className="h-10 flex-1 border border-steel-border bg-graphite-950 px-3 text-xs text-silver-100 focus:border-accent focus:outline-none"
                  />
                  <label className="inline-flex cursor-pointer items-center border border-steel-border px-2.5 text-silver-300 hover:border-accent">
                    <ImagePlus className="h-4 w-4" />
                    <input
                      type="file"
                      accept="image/*"
                      disabled={uploadingField !== null}
                      onChange={(e) =>
                        handleImageUpload(e, "twitter_card_image")
                      }
                      className="sr-only"
                    />
                  </label>
                </div>
              </div>
              <div>
                <label className="block font-mono text-[10px] tracking-[0.14em] text-silver-400 uppercase">
                  Organization Logo URL
                </label>
                <div className="mt-1.5 flex gap-2">
                  <input
                    type="text"
                    value={globalSeo.organization_logo}
                    onChange={(e) =>
                      setGlobalSeo({
                        ...globalSeo,
                        organization_logo: e.target.value,
                      })
                    }
                    className="h-10 flex-1 border border-steel-border bg-graphite-950 px-3 text-xs text-silver-100 focus:border-accent focus:outline-none"
                  />
                  <label className="inline-flex cursor-pointer items-center border border-steel-border px-2.5 text-silver-300 hover:border-accent">
                    <ImagePlus className="h-4 w-4" />
                    <input
                      type="file"
                      accept="image/*"
                      disabled={uploadingField !== null}
                      onChange={(e) =>
                        handleImageUpload(e, "organization_logo")
                      }
                      className="sr-only"
                    />
                  </label>
                </div>
              </div>
            </div>

            {/* Robots Settings */}
            <div className="flex flex-wrap gap-6 border-t border-steel-border pt-4 text-xs text-silver-200">
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={globalSeo.robots_index}
                  onChange={(e) =>
                    setGlobalSeo({
                      ...globalSeo,
                      robots_index: e.target.checked,
                    })
                  }
                  className="h-4 w-4 accent-[#d95b26]"
                />
                <span>Allow Search Indexing (index)</span>
              </label>
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={globalSeo.robots_follow}
                  onChange={(e) =>
                    setGlobalSeo({
                      ...globalSeo,
                      robots_follow: e.target.checked,
                    })
                  }
                  className="h-4 w-4 accent-[#d95b26]"
                />
                <span>Follow Outbound Links (follow)</span>
              </label>
            </div>

            {/* Analytics & Search Console Preparation */}
            <div className="space-y-4 border-t border-steel-border pt-5">
              <div className="flex items-center justify-between gap-2">
                <p className="font-mono text-[11px] tracking-[0.14em] text-accent uppercase">
                  Search Console &amp; Analytics Preparation
                </p>
                <span
                  className={cn(
                    "border px-2 py-0.5 font-mono text-[10px] uppercase",
                    analyticsValid
                      ? "border-emerald-500/40 text-emerald-300"
                      : "border-steel-border text-silver-400"
                  )}
                >
                  {analyticsValid ? "GA4 Script Enabled" : "Tracking Disabled"}
                </span>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block font-mono text-[10px] tracking-[0.14em] text-silver-400 uppercase">
                    Google Search Console Verification Code
                  </label>
                  <input
                    type="text"
                    value={globalSeo.google_site_verification}
                    onChange={(e) =>
                      setGlobalSeo({
                        ...globalSeo,
                        google_site_verification: e.target.value,
                      })
                    }
                    placeholder="Empty = verification tag omitted"
                    className={inputCls}
                  />
                </div>
                <div>
                  <label className="block font-mono text-[10px] tracking-[0.14em] text-silver-400 uppercase">
                    Google Analytics Measurement ID
                  </label>
                  <input
                    type="text"
                    value={globalSeo.google_analytics_id}
                    onChange={(e) =>
                      setGlobalSeo({
                        ...globalSeo,
                        google_analytics_id: e.target.value,
                      })
                    }
                    placeholder="G-XXXXXXXXXX (leave blank to keep disabled)"
                    className={inputCls}
                  />
                </div>
              </div>
            </div>

            <MagneticButton
              type="submit"
              variant="primary"
              size="md"
              disabled={saving}
            >
              <Save className="h-4 w-4" />
              <span>{saving ? "SAVING SEO..." : "SAVE GLOBAL SEO SETTINGS"}</span>
            </MagneticButton>
          </form>

          <div className="xl:col-span-5">
            <SeoLivePreview
              report={globalReport}
              heading="Homepage Google Search Preview"
            />
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-8 xl:grid-cols-12">
          <div className="space-y-5 xl:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-3 border border-steel-border bg-graphite-900/60 p-4">
              <div className="min-w-0 flex-1">
                <label className="block font-mono text-[10px] tracking-[0.14em] text-silver-400 uppercase">
                  Select Product to Edit SEO
                </label>
                <select
                  value={selectedProduct?.id || ""}
                  onChange={(e) => setSelectedProductId(e.target.value)}
                  className={inputCls}
                >
                  {products.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.is_featured ? "★ " : ""}
                      {p.name} (/{p.seo_slug || p.slug})
                    </option>
                  ))}
                </select>
              </div>
              {selectedProduct && (
                <button
                  type="button"
                  onClick={() => {
                    const defaults = buildProductSeoDefaults(selectedProduct);
                    setProducts((prev) =>
                      prev.map((p) =>
                        p.id === selectedProduct.id
                          ? { ...p, ...defaults }
                          : p
                      )
                    );
                  }}
                  className="mt-4 inline-flex items-center gap-1.5 border border-steel-border px-3 py-2 font-mono text-[10px] text-accent uppercase hover:border-accent"
                >
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>Reset Defaults</span>
                </button>
              )}
            </div>

            {selectedProduct && (
              <form
                onSubmit={handleSaveProductSeo}
                className="space-y-4 border border-steel-border bg-graphite-900/60 p-6"
              >
                <div>
                  <label className="block font-mono text-[10px] text-silver-400 uppercase">
                    SEO Title
                  </label>
                  <input
                    type="text"
                    value={selectedProduct.seo_title}
                    onChange={(e) =>
                      setProducts((prev) =>
                        prev.map((p) =>
                          p.id === selectedProduct.id
                            ? { ...p, seo_title: e.target.value }
                            : p
                        )
                      )
                    }
                    className={inputCls}
                  />
                </div>

                <div>
                  <label className="block font-mono text-[10px] text-silver-400 uppercase">
                    Meta Description
                  </label>
                  <textarea
                    rows={3}
                    value={selectedProduct.meta_description}
                    onChange={(e) =>
                      setProducts((prev) =>
                        prev.map((p) =>
                          p.id === selectedProduct.id
                            ? { ...p, meta_description: e.target.value }
                            : p
                        )
                      )
                    }
                    className="mt-1.5 w-full border border-steel-border bg-graphite-950 p-3 text-sm text-silver-100 focus:border-accent focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block font-mono text-[10px] text-silver-400 uppercase">
                      SEO Slug *
                    </label>
                    <input
                      type="text"
                      value={selectedProduct.seo_slug}
                      onChange={(e) =>
                        setProducts((prev) =>
                          prev.map((p) =>
                            p.id === selectedProduct.id
                              ? { ...p, seo_slug: e.target.value }
                              : p
                          )
                        )
                      }
                      className={inputCls}
                    />
                  </div>
                  <div>
                    <label className="block font-mono text-[10px] text-silver-400 uppercase">
                      Focus Keyword
                    </label>
                    <input
                      type="text"
                      value={selectedProduct.focus_keyword}
                      onChange={(e) =>
                        setProducts((prev) =>
                          prev.map((p) =>
                            p.id === selectedProduct.id
                              ? { ...p, focus_keyword: e.target.value }
                              : p
                          )
                        )
                      }
                      className={inputCls}
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-mono text-[10px] text-silver-400 uppercase">
                    Secondary Keywords (Comma-Separated)
                  </label>
                  <input
                    type="text"
                    value={selectedProduct.secondary_keywords.join(", ")}
                    onChange={(e) =>
                      setProducts((prev) =>
                        prev.map((p) =>
                          p.id === selectedProduct.id
                            ? {
                                ...p,
                                secondary_keywords: e.target.value
                                  .split(",")
                                  .map((k) => k.trim())
                                  .filter(Boolean),
                              }
                            : p
                        )
                      )
                    }
                    className={inputCls}
                  />
                </div>

                <div>
                  <label className="block font-mono text-[10px] text-silver-400 uppercase">
                    Canonical URL (Optional)
                  </label>
                  <input
                    type="text"
                    value={selectedProduct.canonical_url}
                    onChange={(e) =>
                      setProducts((prev) =>
                        prev.map((p) =>
                          p.id === selectedProduct.id
                            ? { ...p, canonical_url: e.target.value }
                            : p
                        )
                      )
                    }
                    placeholder="Auto-resolved to /products/<slug> if blank"
                    className={inputCls}
                  />
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block font-mono text-[10px] text-silver-400 uppercase">
                      Open Graph Title
                    </label>
                    <input
                      type="text"
                      value={selectedProduct.og_title}
                      onChange={(e) =>
                        setProducts((prev) =>
                          prev.map((p) =>
                            p.id === selectedProduct.id
                              ? { ...p, og_title: e.target.value }
                              : p
                          )
                        )
                      }
                      className={inputCls}
                    />
                  </div>
                  <div>
                    <label className="block font-mono text-[10px] text-silver-400 uppercase">
                      Social Sharing Image
                    </label>
                    <div className="mt-1.5 flex gap-2">
                      <input
                        type="text"
                        value={selectedProduct.social_image}
                        onChange={(e) =>
                          setProducts((prev) =>
                            prev.map((p) =>
                              p.id === selectedProduct.id
                                ? { ...p, social_image: e.target.value }
                                : p
                            )
                          )
                        }
                        className="h-10 flex-1 border border-steel-border bg-graphite-950 px-3 text-xs text-silver-100 focus:border-accent focus:outline-none"
                      />
                      <label className="inline-flex cursor-pointer items-center border border-steel-border px-2.5 text-silver-300 hover:border-accent">
                        <ImagePlus className="h-4 w-4" />
                        <input
                          type="file"
                          accept="image/*"
                          disabled={uploadingField !== null}
                          onChange={(e) => handleImageUpload(e, "product_social")}
                          className="sr-only"
                        />
                      </label>
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block font-mono text-[10px] text-silver-400 uppercase">
                    Open Graph Description
                  </label>
                  <textarea
                    rows={2}
                    value={selectedProduct.og_description}
                    onChange={(e) =>
                      setProducts((prev) =>
                        prev.map((p) =>
                          p.id === selectedProduct.id
                            ? { ...p, og_description: e.target.value }
                            : p
                        )
                      )
                    }
                    className="mt-1.5 w-full border border-steel-border bg-graphite-950 p-3 text-sm text-silver-100 focus:border-accent focus:outline-none"
                  />
                </div>

                <label className="flex items-center gap-2.5 text-xs text-silver-200">
                  <input
                    type="checkbox"
                    checked={selectedProduct.robots_index}
                    onChange={(e) =>
                      setProducts((prev) =>
                        prev.map((p) =>
                          p.id === selectedProduct.id
                            ? { ...p, robots_index: e.target.checked }
                            : p
                        )
                      )
                    }
                    className="h-4 w-4 accent-[#d95b26]"
                  />
                  <span>Index This Product Page (index / noindex)</span>
                </label>

                <MagneticButton
                  type="submit"
                  variant="primary"
                  size="md"
                  disabled={saving}
                >
                  <Save className="h-4 w-4" />
                  <span>{saving ? "SAVING..." : "SAVE PRODUCT SEO"}</span>
                </MagneticButton>
              </form>
            )}
          </div>

          <div className="xl:col-span-5">
            {productReport && (
              <SeoLivePreview
                report={productReport}
                heading={`${selectedProduct?.name || "Product"} Search Preview`}
              />
            )}
          </div>
        </div>
      )}
    </div>
  );
}
