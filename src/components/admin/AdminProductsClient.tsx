"use client";

import { useMemo, useState, type FormEvent } from "react";
import { Edit3, Plus, Sparkles, Star, Trash2, X } from "lucide-react";
import { ProductImageGalleryManager } from "@/components/admin/ProductImageGalleryManager";
import { SeoLivePreview } from "@/components/admin/SeoLivePreview";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { analyzeProductSeo, buildProductSeoDefaults } from "@/lib/seo";
import { slugify } from "@/lib/validation";
import type {
  CategoryRecord,
  ProductGalleryItem,
  ProductSpecification,
  ProductStatus,
  SupabaseProduct,
} from "@/types";
import { cn } from "@/lib/utils";

interface AdminProductsClientProps {
  initialProducts: SupabaseProduct[];
  categories: CategoryRecord[];
  siteOrigin: string;
}

type ProductDraftForm = {
  id?: string;
  name: string;
  slug: string;
  description: string;
  category_id: string;
  category: string;
  image_url: string;
  image_alt: string;
  gallery_items: ProductGalleryItem[];
  sizesText: string;
  specifications: ProductSpecification[];
  priceText: string;
  is_featured: boolean;
  display_order: number;
  status: ProductStatus;
  seo_title: string;
  meta_description: string;
  seo_slug: string;
  focus_keyword: string;
  secondaryKeywordsText: string;
  canonical_url: string;
  og_title: string;
  og_description: string;
  social_image: string;
  social_image_alt: string;
  robots_index: boolean;
  source_url: string;
};

function productToForm(
  p: SupabaseProduct,
  categories: CategoryRecord[]
): ProductDraftForm {
  const matchedCat =
    categories.find((c) => c.id === p.category_id || c.name === p.category) ??
    categories[0];

  return {
    id: p.id,
    name: p.name,
    slug: p.slug,
    description: p.description,
    category_id: p.category_id || matchedCat?.id || "",
    category: p.category || matchedCat?.name || "Steel Nails",
    image_url: p.image_url,
    image_alt: p.image_alt,
    gallery_items:
      p.gallery_items.length > 0
        ? p.gallery_items
        : p.gallery.map((url) => ({ url, alt: p.image_alt || p.name })),
    sizesText: p.sizes.join(", "),
    specifications: p.specifications,
    priceText: p.price !== null ? String(p.price) : "",
    is_featured: p.is_featured,
    display_order: p.display_order,
    status: p.status,
    seo_title: p.seo_title,
    meta_description: p.meta_description,
    seo_slug: p.seo_slug,
    focus_keyword: p.focus_keyword,
    secondaryKeywordsText: p.secondary_keywords.join(", "),
    canonical_url: p.canonical_url,
    og_title: p.og_title,
    og_description: p.og_description,
    social_image: p.social_image,
    social_image_alt: p.social_image_alt,
    robots_index: p.robots_index,
    source_url: p.source_url,
  };
}

function emptyDraftForm(
  categories: CategoryRecord[],
  nextOrder: number
): ProductDraftForm {
  const defaultCat = categories[0];
  return {
    name: "",
    slug: "",
    description: "",
    category_id: defaultCat?.id || "",
    category: defaultCat?.name || "Steel Nails",
    image_url: "",
    image_alt: "",
    gallery_items: [],
    sizesText: "",
    specifications: [],
    priceText: "",
    is_featured: false,
    display_order: nextOrder,
    status: "published",
    seo_title: "",
    meta_description: "",
    seo_slug: "",
    focus_keyword: "",
    secondaryKeywordsText: "",
    canonical_url: "",
    og_title: "",
    og_description: "",
    social_image: "",
    social_image_alt: "",
    robots_index: true,
    source_url: "https://muruganagancies.wixsite.com/murugan-agencies",
  };
}

export function AdminProductsClient({
  initialProducts,
  categories,
  siteOrigin,
}: AdminProductsClientProps) {
  const [products, setProducts] = useState<SupabaseProduct[]>(initialProducts);
  const [editingForm, setEditingForm] = useState<ProductDraftForm | null>(null);
  const [editorTab, setEditorTab] = useState<"details" | "seo">("details");
  const [saving, setSaving] = useState(false);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [banner, setBanner] = useState<{
    type: "ok" | "err";
    text: string;
  } | null>(null);

  const syntheticProductForPreview = useMemo<SupabaseProduct | null>(() => {
    if (!editingForm) return null;
    return {
      id: editingForm.id || "__new__",
      name: editingForm.name || "Untitled Product",
      slug: editingForm.slug || slugify(editingForm.name || "product"),
      description: editingForm.description,
      category_id: editingForm.category_id || null,
      category: editingForm.category,
      image_url: editingForm.image_url,
      image_alt: editingForm.image_alt,
      gallery: editingForm.gallery_items.map((g) => g.url),
      gallery_items: editingForm.gallery_items,
      sizes: editingForm.sizesText
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean),
      specifications: editingForm.specifications,
      price: editingForm.priceText ? Number(editingForm.priceText) : null,
      is_featured: editingForm.is_featured,
      display_order: editingForm.display_order,
      status: editingForm.status,
      seo_title: editingForm.seo_title,
      meta_description: editingForm.meta_description,
      seo_slug: editingForm.seo_slug || editingForm.slug,
      focus_keyword: editingForm.focus_keyword,
      secondary_keywords: editingForm.secondaryKeywordsText
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean),
      canonical_url: editingForm.canonical_url,
      og_title: editingForm.og_title,
      og_description: editingForm.og_description,
      social_image: editingForm.social_image,
      social_image_alt: editingForm.social_image_alt,
      robots_index: editingForm.robots_index,
      created_at: new Date().toISOString(),
      source_url: editingForm.source_url,
    };
  }, [editingForm]);

  const seoReport = useMemo(() => {
    if (!syntheticProductForPreview) return null;
    return analyzeProductSeo(syntheticProductForPreview, products, siteOrigin);
  }, [syntheticProductForPreview, products, siteOrigin]);

  const handleAutoSeo = () => {
    if (!editingForm) return;
    const defaults = buildProductSeoDefaults({
      name: editingForm.name || "Product",
      slug: editingForm.slug || slugify(editingForm.name || "product"),
      category: editingForm.category,
      description: editingForm.description,
      image_url: editingForm.image_url,
      image_alt: editingForm.image_alt,
    });
    setEditingForm({
      ...editingForm,
      ...defaults,
      secondaryKeywordsText: defaults.secondary_keywords.join(", "),
    });
  };

  const handleSave = async (e: FormEvent) => {
    e.preventDefault();
    if (!editingForm) return;

    setSaving(true);
    setBanner(null);

    const payload = {
      name: editingForm.name,
      slug: editingForm.slug || slugify(editingForm.name),
      description: editingForm.description,
      category_id: editingForm.category_id || null,
      category: editingForm.category,
      image_url:
        editingForm.image_url || editingForm.gallery_items[0]?.url || "",
      image_alt:
        editingForm.image_alt ||
        editingForm.gallery_items[0]?.alt ||
        `${editingForm.name} supplied by Murugan Agencies`,
      gallery_items: editingForm.gallery_items,
      sizes: editingForm.sizesText
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean),
      specifications: editingForm.specifications.filter(
        (s) => s.label.trim() && s.value.trim()
      ),
      price: editingForm.priceText.trim()
        ? Number(editingForm.priceText)
        : null,
      is_featured: editingForm.is_featured,
      display_order: Number(editingForm.display_order || 0),
      status: editingForm.status,
      seo_title: editingForm.seo_title,
      meta_description: editingForm.meta_description,
      seo_slug:
        editingForm.seo_slug ||
        editingForm.slug ||
        slugify(editingForm.name),
      focus_keyword: editingForm.focus_keyword,
      secondary_keywords: editingForm.secondaryKeywordsText
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean),
      canonical_url: editingForm.canonical_url,
      og_title: editingForm.og_title,
      og_description: editingForm.og_description,
      social_image:
        editingForm.social_image ||
        editingForm.image_url ||
        editingForm.gallery_items[0]?.url ||
        "",
      social_image_alt:
        editingForm.social_image_alt || editingForm.image_alt,
      robots_index: editingForm.robots_index,
      source_url: editingForm.source_url,
    };

    try {
      const isEdit = Boolean(editingForm.id);
      const endpoint = isEdit
        ? `/api/admin/products/${editingForm.id}`
        : "/api/admin/products";
      const res = await fetch(endpoint, {
        method: isEdit ? "PATCH" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = (await res.json().catch(() => ({}))) as {
        product?: SupabaseProduct;
        error?: string;
      };

      if (!res.ok || !data.product) {
        setBanner({
          type: "err",
          text: data.error || "Unable to save product.",
        });
        return;
      }

      const saved = data.product;
      setProducts((prev) => {
        const next = isEdit
          ? prev.map((item) => (item.id === saved.id ? saved : item))
          : [saved, ...prev];
        return [...next].sort((a, b) => a.display_order - b.display_order);
      });

      setEditingForm(null);
      setBanner({
        type: "ok",
        text: isEdit
          ? `Updated "${saved.name}".`
          : `Created "${saved.name}".`,
      });
    } finally {
      setSaving(false);
    }
  };

  const handleToggleStatus = async (product: SupabaseProduct) => {
    const nextStatus: ProductStatus =
      product.status === "published" ? "draft" : "published";
    setSaving(true);
    setBanner(null);

    try {
      const res = await fetch(`/api/admin/products/${product.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: product.name,
          slug: product.slug,
          description: product.description,
          category_id: product.category_id,
          category: product.category,
          image_url: product.image_url,
          image_alt: product.image_alt,
          gallery_items:
            product.gallery_items.length > 0
              ? product.gallery_items
              : product.gallery.map((url) => ({
                  url,
                  alt: product.image_alt || product.name,
                })),
          sizes: product.sizes,
          specifications: product.specifications,
          price: product.price,
          is_featured: product.is_featured,
          display_order: product.display_order,
          status: nextStatus,
          seo_title: product.seo_title,
          meta_description: product.meta_description,
          seo_slug: product.seo_slug,
          focus_keyword: product.focus_keyword,
          secondary_keywords: product.secondary_keywords,
          canonical_url: product.canonical_url,
          og_title: product.og_title,
          og_description: product.og_description,
          social_image: product.social_image,
          social_image_alt: product.social_image_alt,
          robots_index: product.robots_index,
          source_url: product.source_url,
        }),
      });

      const data = (await res.json().catch(() => ({}))) as {
        product?: SupabaseProduct;
        error?: string;
      };
      if (!res.ok || !data.product) {
        setBanner({
          type: "err",
          text: data.error || "Unable to update product publish status.",
        });
        return;
      }

      const updated = data.product;
      setProducts((prev) =>
        prev.map((item) => (item.id === updated.id ? updated : item))
      );
      setBanner({
        type: "ok",
        text:
          nextStatus === "published"
            ? `Published "${updated.name}" — now visible on the public website.`
            : `Unpublished "${updated.name}" — moved to draft (hidden from public website).`,
      });
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteConfirmed = async (id: string) => {
    setSaving(true);
    setBanner(null);
    try {
      const res = await fetch(`/api/admin/products/${id}`, {
        method: "DELETE",
      });
      if (!res.ok) {
        const data = (await res.json().catch(() => ({}))) as {
          error?: string;
        };
        setBanner({
          type: "err",
          text: data.error || "Failed to delete product.",
        });
        return;
      }

      setProducts((prev) => prev.filter((p) => p.id !== id));
      setConfirmDeleteId(null);
      if (editingForm?.id === id) setEditingForm(null);
      setBanner({ type: "ok", text: "Product deleted permanently." });
    } finally {
      setSaving(false);
    }
  };

  const inputCls =
    "mt-1.5 h-10 w-full border border-steel-border bg-graphite-950 px-3 text-sm text-silver-100 placeholder:text-silver-500 focus:border-accent focus:outline-none";

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <p className="font-mono text-xs text-silver-400">
          Showing {products.length} catalog products. Every published product
          automatically displays on the public website.
        </p>
        <MagneticButton
          type="button"
          variant="primary"
          size="md"
          onClick={() => {
            setEditorTab("details");
            setEditingForm(emptyDraftForm(categories, products.length + 1));
          }}
        >
          <Plus className="h-4 w-4" />
          <span>Add Product</span>
        </MagneticButton>
      </div>

      {banner && (
        <div
          role="status"
          className={cn(
            "border-l-2 p-3.5 text-xs",
            banner.type === "ok"
              ? "border-emerald-500 bg-emerald-950/25 text-emerald-200"
              : "border-red-500 bg-red-950/30 text-red-200"
          )}
        >
          {banner.text}
        </div>
      )}

      {/* Product Editor Drawer / Panel */}
      {editingForm && (
        <form
          onSubmit={handleSave}
          className="space-y-6 border border-accent/50 bg-graphite-900/90 p-5 sm:p-7"
        >
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-steel-border pb-4">
            <div>
              <p className="font-mono text-[10px] tracking-[0.16em] text-accent uppercase">
                {editingForm.id ? "Editing Product" : "New Product Record"}
              </p>
              <h2 className="mt-1 font-display text-xl font-bold text-silver-100">
                {editingForm.name || "Untitled Product"}
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {(
                [
                  ["details", "1. Details & Product Images"],
                  ["seo", "2. SEO & Preview"],
                ] as const
              ).map(([tabKey, label]) => (
                <button
                  key={tabKey}
                  type="button"
                  onClick={() => setEditorTab(tabKey)}
                  className={cn(
                    "border px-3 py-1.5 font-mono text-[11px] uppercase transition-colors",
                    editorTab === tabKey
                      ? "border-accent bg-accent text-graphite-950 font-semibold"
                      : "border-steel-border bg-graphite-950 text-silver-300 hover:border-steel-border-strong"
                  )}
                >
                  {label}
                </button>
              ))}
              <button
                type="button"
                aria-label="Close product editor"
                onClick={() => setEditingForm(null)}
                className="ml-2 inline-flex h-8 w-8 items-center justify-center border border-steel-border text-silver-400 hover:text-silver-100"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          {editorTab === "details" && (
            <div className="space-y-5">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block font-mono text-[10px] tracking-[0.14em] text-silver-400 uppercase">
                    Product Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={editingForm.name}
                    onChange={(e) => {
                      const nextName = e.target.value;
                      setEditingForm({
                        ...editingForm,
                        name: nextName,
                        slug: editingForm.id
                          ? editingForm.slug
                          : slugify(nextName),
                      });
                    }}
                    placeholder="e.g. MS Wire Nails"
                    className={inputCls}
                  />
                </div>
                <div>
                  <label className="block font-mono text-[10px] tracking-[0.14em] text-silver-400 uppercase">
                    URL Slug *
                  </label>
                  <div className="mt-1.5 flex gap-2">
                    <input
                      type="text"
                      required
                      value={editingForm.slug}
                      onChange={(e) =>
                        setEditingForm({ ...editingForm, slug: e.target.value })
                      }
                      className="h-10 flex-1 border border-steel-border bg-graphite-950 px-3 font-mono text-xs text-silver-100 focus:border-accent focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={() =>
                        setEditingForm({
                          ...editingForm,
                          slug: slugify(editingForm.name),
                        })
                      }
                      className="border border-steel-border px-3 font-mono text-[10px] text-silver-300 uppercase hover:border-accent"
                    >
                      Slugify
                    </button>
                  </div>
                </div>
                <div>
                  <label className="block font-mono text-[10px] tracking-[0.14em] text-silver-400 uppercase">
                    Category
                  </label>
                  <select
                    value={editingForm.category_id}
                    onChange={(e) => {
                      const cat = categories.find(
                        (c) => c.id === e.target.value
                      );
                      setEditingForm({
                        ...editingForm,
                        category_id: e.target.value,
                        category: cat?.name || editingForm.category,
                      });
                    }}
                    className={inputCls}
                  >
                    {categories.map((cat) => (
                      <option key={cat.id} value={cat.id}>
                        {cat.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block font-mono text-[10px] tracking-[0.14em] text-silver-400 uppercase">
                      Status
                    </label>
                    <select
                      value={editingForm.status}
                      onChange={(e) =>
                        setEditingForm({
                          ...editingForm,
                          status: e.target.value as ProductStatus,
                        })
                      }
                      className={inputCls}
                    >
                      <option value="published">Published</option>
                      <option value="draft">Draft</option>
                    </select>
                  </div>
                  <div>
                    <label className="block font-mono text-[10px] tracking-[0.14em] text-silver-400 uppercase">
                      Display Order
                    </label>
                    <input
                      type="number"
                      min={0}
                      value={editingForm.display_order}
                      onChange={(e) =>
                        setEditingForm({
                          ...editingForm,
                          display_order: Number(e.target.value || 0),
                        })
                      }
                      className={inputCls}
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="block font-mono text-[10px] tracking-[0.14em] text-silver-400 uppercase">
                  Description
                </label>
                <textarea
                  rows={4}
                  value={editingForm.description}
                  onChange={(e) =>
                    setEditingForm({
                      ...editingForm,
                      description: e.target.value,
                    })
                  }
                  className="mt-1.5 w-full border border-steel-border bg-graphite-950 p-3 text-sm text-silver-100 focus:border-accent focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block font-mono text-[10px] tracking-[0.14em] text-silver-400 uppercase">
                    Available Sizes (Comma-Separated)
                  </label>
                  <input
                    type="text"
                    value={editingForm.sizesText}
                    onChange={(e) =>
                      setEditingForm({
                        ...editingForm,
                        sizesText: e.target.value,
                      })
                    }
                    placeholder="Leave blank if quote-only"
                    className={inputCls}
                  />
                </div>
                <div>
                  <label className="block font-mono text-[10px] tracking-[0.14em] text-silver-400 uppercase">
                    Optional Price ₹ (Blank = Quote Only)
                  </label>
                  <input
                    type="number"
                    min={0}
                    step="0.01"
                    value={editingForm.priceText}
                    onChange={(e) =>
                      setEditingForm({
                        ...editingForm,
                        priceText: e.target.value,
                      })
                    }
                    placeholder="Leave blank unless confirmed"
                    className={inputCls}
                  />
                </div>
              </div>

              {/* Dynamic Specifications Editor */}
              <div className="space-y-3 border-t border-steel-border pt-4">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] tracking-[0.14em] text-silver-400 uppercase">
                    Technical Specifications (Optional)
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      setEditingForm({
                        ...editingForm,
                        specifications: [
                          ...editingForm.specifications,
                          { label: "", value: "" },
                        ],
                      })
                    }
                    className="border border-steel-border px-2.5 py-1 font-mono text-[10px] text-silver-200 uppercase hover:border-accent"
                  >
                    + Add Spec Row
                  </button>
                </div>
                {editingForm.specifications.map((spec, idx) => (
                  <div key={idx} className="grid grid-cols-12 gap-2">
                    <input
                      type="text"
                      placeholder="Label (e.g. Material)"
                      value={spec.label}
                      onChange={(e) => {
                        const copy = [...editingForm.specifications];
                        copy[idx] = { ...copy[idx], label: e.target.value };
                        setEditingForm({ ...editingForm, specifications: copy });
                      }}
                      className="col-span-5 h-9 border border-steel-border bg-graphite-950 px-2.5 text-xs text-silver-100"
                    />
                    <input
                      type="text"
                      placeholder="Value"
                      value={spec.value}
                      onChange={(e) => {
                        const copy = [...editingForm.specifications];
                        copy[idx] = { ...copy[idx], value: e.target.value };
                        setEditingForm({ ...editingForm, specifications: copy });
                      }}
                      className="col-span-6 h-9 border border-steel-border bg-graphite-950 px-2.5 text-xs text-silver-100"
                    />
                    <button
                      type="button"
                      onClick={() =>
                        setEditingForm({
                          ...editingForm,
                          specifications: editingForm.specifications.filter(
                            (_, i) => i !== idx
                          ),
                        })
                      }
                      className="col-span-1 flex items-center justify-center border border-steel-border text-silver-400 hover:text-red-400"
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                  </div>
                ))}
              </div>

              <label className="flex items-center gap-2.5 pt-2 text-sm text-silver-200">
                <input
                  type="checkbox"
                  checked={editingForm.is_featured}
                  onChange={(e) =>
                    setEditingForm({
                      ...editingForm,
                      is_featured: e.target.checked,
                    })
                  }
                  className="h-4 w-4 accent-[#d95b26]"
                />
                <span>Featured Product Badge (Optional highlight)</span>
              </label>

              <ProductImageGalleryManager
                productName={editingForm.name}
                coverUrl={editingForm.image_url}
                coverAlt={editingForm.image_alt}
                galleryItems={editingForm.gallery_items}
                onChange={({ coverUrl, coverAlt, galleryItems }) =>
                  setEditingForm((prev) =>
                    prev
                      ? {
                          ...prev,
                          image_url: coverUrl,
                          image_alt: coverAlt,
                          social_image:
                            !prev.social_image ||
                            prev.social_image === prev.image_url
                              ? coverUrl
                              : prev.social_image,
                          social_image_alt:
                            !prev.social_image_alt ||
                            prev.social_image_alt === prev.image_alt
                              ? coverAlt
                              : prev.social_image_alt,
                          gallery_items: galleryItems,
                        }
                      : prev
                  )
                }
              />
            </div>
          )}

          {editorTab === "seo" && (
            <div className="grid grid-cols-1 gap-6 xl:grid-cols-12">
              <div className="space-y-4 xl:col-span-7">
                <div className="flex justify-end">
                  <button
                    type="button"
                    onClick={handleAutoSeo}
                    className="inline-flex items-center gap-1.5 border border-steel-border px-3 py-1.5 font-mono text-[10px] text-accent uppercase hover:border-accent"
                  >
                    <Sparkles className="h-3.5 w-3.5" />
                    <span>Auto-Fill SEO Defaults</span>
                  </button>
                </div>

                <div>
                  <label className="block font-mono text-[10px] text-silver-400 uppercase">
                    SEO Title
                  </label>
                  <input
                    type="text"
                    value={editingForm.seo_title}
                    onChange={(e) =>
                      setEditingForm({
                        ...editingForm,
                        seo_title: e.target.value,
                      })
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
                    value={editingForm.meta_description}
                    onChange={(e) =>
                      setEditingForm({
                        ...editingForm,
                        meta_description: e.target.value,
                      })
                    }
                    className="mt-1.5 w-full border border-steel-border bg-graphite-950 p-3 text-sm text-silver-100 focus:border-accent focus:outline-none"
                  />
                </div>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block font-mono text-[10px] text-silver-400 uppercase">
                      SEO Slug
                    </label>
                    <input
                      type="text"
                      value={editingForm.seo_slug}
                      onChange={(e) =>
                        setEditingForm({
                          ...editingForm,
                          seo_slug: e.target.value,
                        })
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
                      value={editingForm.focus_keyword}
                      onChange={(e) =>
                        setEditingForm({
                          ...editingForm,
                          focus_keyword: e.target.value,
                        })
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
                    value={editingForm.secondaryKeywordsText}
                    onChange={(e) =>
                      setEditingForm({
                        ...editingForm,
                        secondaryKeywordsText: e.target.value,
                      })
                    }
                    className={inputCls}
                  />
                </div>
                <div>
                  <label className="block font-mono text-[10px] text-silver-400 uppercase">
                    Canonical URL Override (Optional)
                  </label>
                  <input
                    type="text"
                    value={editingForm.canonical_url}
                    onChange={(e) =>
                      setEditingForm({
                        ...editingForm,
                        canonical_url: e.target.value,
                      })
                    }
                    placeholder="Auto-generated if left blank"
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
                      value={editingForm.og_title}
                      onChange={(e) =>
                        setEditingForm({
                          ...editingForm,
                          og_title: e.target.value,
                        })
                      }
                      className={inputCls}
                    />
                  </div>
                  <div>
                    <label className="block font-mono text-[10px] text-silver-400 uppercase">
                      Social Sharing Image URL
                    </label>
                    <input
                      type="text"
                      value={editingForm.social_image}
                      onChange={(e) =>
                        setEditingForm({
                          ...editingForm,
                          social_image: e.target.value,
                        })
                      }
                      className={inputCls}
                    />
                  </div>
                </div>
                <div>
                  <label className="block font-mono text-[10px] text-silver-400 uppercase">
                    Open Graph Description
                  </label>
                  <textarea
                    rows={2}
                    value={editingForm.og_description}
                    onChange={(e) =>
                      setEditingForm({
                        ...editingForm,
                        og_description: e.target.value,
                      })
                    }
                    className="mt-1.5 w-full border border-steel-border bg-graphite-950 p-3 text-sm text-silver-100 focus:border-accent focus:outline-none"
                  />
                </div>
                <label className="flex items-center gap-2.5 text-xs text-silver-200">
                  <input
                    type="checkbox"
                    checked={editingForm.robots_index}
                    onChange={(e) =>
                      setEditingForm({
                        ...editingForm,
                        robots_index: e.target.checked,
                      })
                    }
                    className="h-4 w-4 accent-[#d95b26]"
                  />
                  <span>Allow Search Engines to Index (index / noindex)</span>
                </label>
              </div>

              <div className="xl:col-span-5">
                {seoReport && (
                  <SeoLivePreview
                    report={seoReport}
                    heading="Product Google Search Preview"
                  />
                )}
              </div>
            </div>
          )}

          <div className="flex flex-wrap justify-end gap-3 border-t border-steel-border pt-5">
            <button
              type="button"
              onClick={() => setEditingForm(null)}
              className="border border-steel-border px-4 py-2.5 font-mono text-xs text-silver-300 uppercase hover:border-steel-border-strong"
            >
              Cancel
            </button>
            <MagneticButton
              type="submit"
              variant="primary"
              size="md"
              disabled={saving}
            >
              {saving ? "SAVING PRODUCT..." : "SAVE PRODUCT"}
            </MagneticButton>
          </div>
        </form>
      )}

      {/* Product Catalog Table / Mobile Cards */}
      <div className="divide-y divide-steel-border border border-steel-border bg-graphite-900/50">
        {products.map((product) => (
          <div
            key={product.id}
            className="grid grid-cols-1 items-center gap-4 p-4 sm:grid-cols-12"
          >
            <div className="flex items-center gap-4 sm:col-span-5">
              <div className="flex h-14 w-20 shrink-0 items-center justify-center overflow-hidden bg-graphite-950">
                {product.image_url ? (
                  /* eslint-disable-next-line @next/next/no-img-element */
                  <img
                    src={product.image_url}
                    alt={product.image_alt || product.name}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <span className="font-mono text-[9px] text-silver-500 uppercase">
                    No Img
                  </span>
                )}
              </div>
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="truncate font-display text-base font-semibold text-silver-100">
                    {product.name}
                  </h3>
                  {product.is_featured && (
                    <span className="inline-flex items-center gap-1 border border-accent/50 bg-accent/15 px-1.5 py-0.5 font-mono text-[9px] text-accent uppercase">
                      <Star className="h-2.5 w-2.5 fill-current" />
                      Featured
                    </span>
                  )}
                </div>
                <p className="mt-0.5 truncate font-mono text-[11px] text-silver-400">
                  {product.category} • /products/{product.slug}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 sm:col-span-4">
              <span
                className={
                  product.status === "published"
                    ? "border border-emerald-500/40 px-2 py-0.5 font-mono text-[10px] text-emerald-300 uppercase"
                    : "border border-amber-500/40 px-2 py-0.5 font-mono text-[10px] text-amber-300 uppercase"
                }
              >
                {product.status}
              </span>
              <span className="border border-steel-border px-2 py-0.5 font-mono text-[10px] text-silver-400 uppercase">
                Order: {product.display_order}
              </span>
              <span className="border border-steel-border px-2 py-0.5 font-mono text-[10px] text-silver-400 uppercase">
                {product.robots_index ? "Index" : "Noindex"}
              </span>
            </div>

            <div className="flex flex-wrap items-center justify-end gap-2 sm:col-span-3">
              <button
                type="button"
                disabled={saving}
                onClick={() => handleToggleStatus(product)}
                className={cn(
                  "border px-2.5 py-1.5 font-mono text-[10px] uppercase transition-colors disabled:opacity-50",
                  product.status === "published"
                    ? "border-steel-border text-silver-300 hover:border-amber-500/60 hover:text-amber-300"
                    : "border-emerald-500/40 text-emerald-300 hover:border-emerald-400"
                )}
              >
                {product.status === "published" ? "Unpublish" : "Publish"}
              </button>
              <button
                type="button"
                onClick={() => {
                  setEditorTab("details");
                  setEditingForm(productToForm(product, categories));
                }}
                className="inline-flex items-center gap-1.5 border border-steel-border px-3 py-1.5 font-mono text-[11px] text-silver-200 uppercase transition-colors hover:border-accent hover:text-accent"
              >
                <Edit3 className="h-3.5 w-3.5" />
                <span>Edit</span>
              </button>
              <button
                type="button"
                aria-label={`Delete ${product.name}`}
                onClick={() => setConfirmDeleteId(product.id)}
                className="inline-flex items-center justify-center border border-steel-border p-1.5 text-silver-400 transition-colors hover:border-red-500/60 hover:text-red-400"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>

            {confirmDeleteId === product.id && (
              <div className="col-span-full mt-2 flex flex-wrap items-center justify-between gap-3 border border-red-500/50 bg-red-950/30 p-3 text-xs">
                <span className="text-red-200">
                  Permanently delete product <strong>{product.name}</strong>?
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
                    disabled={saving}
                    onClick={() => handleDeleteConfirmed(product.id)}
                    className="bg-red-600 px-3 py-1 font-mono text-[11px] font-semibold text-white uppercase hover:bg-red-500"
                  >
                    Confirm Delete
                  </button>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
