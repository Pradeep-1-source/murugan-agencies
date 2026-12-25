"use client";

import { useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, CheckCircle2, Info, Mail, Phone } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { ShinyButton } from "@/components/ui/shiny-button";
import { EditorialTextReveal } from "@/components/animations/EditorialTextReveal";
import {
  COMPANY_INFO,
  SECONDARY_PRODUCTS,
} from "@/lib/company";
import type {
  CompanySettingsRecord,
  EnquiryFormPayload,
  SupabaseProduct,
} from "@/types";
import { cn } from "@/lib/utils";

export const PRODUCT_ENQUIRY_OPTIONS = [
  "Steel Nails (MS Wire Nails)",
  ...SECONDARY_PRODUCTS.map((p) => p.name),
  "Multiple Products / Bulk Requirement",
] as const;

interface ContactSectionProps {
  productSelection: string;
  onProductSelectionChange: (value: string) => void;
  products?: readonly SupabaseProduct[];
  company?: CompanySettingsRecord;
}

type FormErrors = Partial<Record<keyof EnquiryFormPayload, string>>;

function validatePayload(payload: EnquiryFormPayload): FormErrors {
  const errors: FormErrors = {};
  if (!payload.firstName.trim()) errors.firstName = "First name is required.";
  if (!payload.lastName.trim()) errors.lastName = "Last name is required.";
  if (!payload.companyName.trim())
    errors.companyName = "Company name is required.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(payload.email.trim())) {
    errors.email = "Enter a valid email address.";
  }
  if (!/^[+\d\s()-]{7,20}$/.test(payload.phone.trim())) {
    errors.phone = "Enter a valid phone number.";
  }
  if (!payload.requiredQuantity.trim()) {
    errors.requiredQuantity = "Required quantity is required.";
  }
  if (!payload.deliveryLocation.trim()) {
    errors.deliveryLocation = "Delivery location is required.";
  }
  if (payload.inquiryDetails.trim().length < 10) {
    errors.inquiryDetails =
      "Please share at least 10 characters about your requirement.";
  }
  return errors;
}

export function ContactSection({
  productSelection,
  onProductSelectionChange,
  products,
  company,
}: ContactSectionProps) {
  const displayCompany = {
    name: company?.name || COMPANY_INFO.name,
    gstNumber: company?.gst_number || COMPANY_INFO.gstNumber,
    phone: company?.phone || COMPANY_INFO.phone,
    email: company?.email || COMPANY_INFO.email,
    address: company?.address || COMPANY_INFO.address,
    instagramHandle: company?.instagram_handle || COMPANY_INFO.instagramHandle,
    businessHours: company?.business_hours || COMPANY_INFO.businessHours,
  };

  const productOptions = products?.length
    ? Array.from(
        new Set([
          "Steel Nails (MS Wire Nails)",
          ...products.map((p) =>
            p.slug === "ms-wire-nails" ? "Steel Nails (MS Wire Nails)" : p.name
          ),
          "Multiple Products / Bulk Requirement",
        ])
      )
    : [...PRODUCT_ENQUIRY_OPTIONS];

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [requiredQuantity, setRequiredQuantity] = useState("");
  const [deliveryLocation, setDeliveryLocation] = useState("");
  const [inquiryDetails, setInquiryDetails] = useState("");

  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [savedEnquiryId, setSavedEnquiryId] = useState<string | null>(null);
  const [preparedPayload, setPreparedPayload] =
    useState<EnquiryFormPayload | null>(null);

  const clearFieldError = (field: keyof EnquiryFormPayload) => {
    setPreparedPayload(null);
    setSavedEnquiryId(null);
    setSubmitError(null);
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const payload: EnquiryFormPayload = {
      firstName: firstName.trim(),
      lastName: lastName.trim(),
      companyName: companyName.trim(),
      email: email.trim(),
      phone: phone.trim(),
      productSelection,
      requiredQuantity: requiredQuantity.trim(),
      deliveryLocation: deliveryLocation.trim(),
      inquiryDetails: inquiryDetails.trim(),
    };

    const validationErrors = validatePayload(payload);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setPreparedPayload(null);
      setSavedEnquiryId(null);
      return;
    }

    setErrors({});
    setSubmitError(null);
    setSubmitting(true);

    const matchedProduct = products?.find(
      (p) =>
        p.name === payload.productSelection ||
        (payload.productSelection.includes("MS Wire Nails") &&
          p.slug === "ms-wire-nails")
    );

    try {
      const response = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...payload,
          productId: matchedProduct?.id ?? null,
        }),
      });
      const result = (await response.json().catch(() => ({}))) as {
        ok?: boolean;
        id?: string;
        code?: string;
        error?: string;
      };

      if (response.ok && result.ok) {
        setSavedEnquiryId(result.id || "submitted");
        setPreparedPayload(payload);
        setFirstName("");
        setLastName("");
        setCompanyName("");
        setEmail("");
        setPhone("");
        setRequiredQuantity("");
        setDeliveryLocation("");
        setInquiryDetails("");
      } else if (result.code === "SUPABASE_NOT_CONFIGURED") {
        setSavedEnquiryId(null);
        setPreparedPayload(payload);
      } else {
        setSubmitError(result.error || "Unable to submit enquiry right now.");
      }
    } catch {
      setSubmitError("Network error while sending enquiry. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const mailtoSubject = preparedPayload
    ? encodeURIComponent(
        `Quote Enquiry: ${preparedPayload.productSelection} — ${preparedPayload.companyName}`
      )
    : "";

  const mailtoBody = preparedPayload
    ? encodeURIComponent(
        [
          `Name: ${preparedPayload.firstName} ${preparedPayload.lastName}`,
          `Company: ${preparedPayload.companyName}`,
          `Phone: ${preparedPayload.phone}`,
          `Email: ${preparedPayload.email}`,
          `Product: ${preparedPayload.productSelection}`,
          `Quantity: ${preparedPayload.requiredQuantity}`,
          `Delivery Location: ${preparedPayload.deliveryLocation}`,
          "",
          `Details:\n${preparedPayload.inquiryDetails}`,
        ].join("\n")
      )
    : "";

  const inputBase =
    "mt-1.5 h-11 w-full rounded-md border bg-[#151719] px-3.5 text-sm text-[#FFFFFF] placeholder:text-[#7C858E] transition-all duration-200 focus:bg-[#111315] focus:outline-none focus:ring-2";

  return (
    <section
      id="contact"
      className="relative border-b border-[#343A40] bg-[#111315] py-24 text-[#FFFFFF] sm:py-28"
    >
      <Container>
        <div className="mb-14 grid grid-cols-1 gap-6 border-b border-[#343A40] pb-10 lg:grid-cols-12 lg:items-end">
          <div className="space-y-3 lg:col-span-8">
            <p className="font-mono text-[11px] font-semibold tracking-[0.2em] text-[#FF6B26] uppercase">
              Bulk Quotations &amp; Enquiries
            </p>
            <EditorialTextReveal>
              <h2 className="font-display text-3xl leading-[1.04] font-semibold tracking-[-0.02em] text-[#FFFFFF] uppercase sm:text-5xl">
                LET&apos;S DISCUSS YOUR REQUIREMENTS.
              </h2>
            </EditorialTextReveal>
          </div>
          <p className="text-sm leading-relaxed text-[#B8BEC4] lg:col-span-4">
            Submit your material, quantity, and delivery details, or contact
            our Madurai desk directly by phone or email.
          </p>
        </div>

        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
          {/* Left: Dark Card Verified Business Ledger */}
          <div className="min-w-0 rounded-lg border border-[#343A40] bg-[#1C2023] p-6 shadow-[0_18px_44px_-22px_rgba(0,0,0,0.8)] sm:p-8 lg:col-span-4">
            <p className="font-mono text-[10px] font-semibold tracking-[0.18em] text-[#FF6B26] uppercase">
              Direct Madurai Desk
            </p>
            <dl className="mt-4 divide-y divide-[#343A40] border-t border-[#343A40]">
              <div className="py-4">
                <dt className="font-mono text-[10px] tracking-[0.16em] text-[#9AA2AA] uppercase">
                  Business
                </dt>
                <dd className="mt-1 font-display text-lg font-semibold text-[#FFFFFF]">
                  {displayCompany.name}
                </dd>
              </div>

              <div className="py-4">
                <dt className="font-mono text-[10px] tracking-[0.16em] text-[#9AA2AA] uppercase">
                  GST Registration
                </dt>
                <dd className="mt-1 font-mono text-xs font-medium text-[#FFFFFF]">
                  {displayCompany.gstNumber}
                </dd>
              </div>

              <div className="py-4">
                <dt className="font-mono text-[10px] tracking-[0.16em] text-[#9AA2AA] uppercase">
                  Phone
                </dt>
                <dd className="mt-1">
                  <a
                    href={`tel:${displayCompany.phone.replace(/\s+/g, "")}`}
                    className="font-mono text-sm font-medium text-[#FFFFFF] underline decoration-[#525A62] underline-offset-4 transition-colors hover:text-[#FF6B26] hover:decoration-[#FF6B26]"
                  >
                    {displayCompany.phone}
                  </a>
                </dd>
              </div>

              <div className="py-4">
                <dt className="font-mono text-[10px] tracking-[0.16em] text-[#9AA2AA] uppercase">
                  Email
                </dt>
                <dd className="mt-1">
                  <a
                    href={`mailto:${displayCompany.email}`}
                    className="text-sm font-medium text-[#FFFFFF] underline decoration-[#525A62] underline-offset-4 transition-colors hover:text-[#FF6B26] hover:decoration-[#FF6B26]"
                  >
                    {displayCompany.email}
                  </a>
                </dd>
              </div>

              <div className="py-4">
                <dt className="font-mono text-[10px] tracking-[0.16em] text-[#9AA2AA] uppercase">
                  Address
                </dt>
                <dd className="mt-1 text-sm leading-relaxed text-[#B8BEC4]">
                  {displayCompany.address}
                </dd>
              </div>

              <div className="grid grid-cols-1 gap-4 pt-4 sm:grid-cols-2 lg:grid-cols-1">
                <div>
                  <dt className="font-mono text-[10px] tracking-[0.16em] text-[#9AA2AA] uppercase">
                    Instagram
                  </dt>
                  <dd className="mt-1 font-mono text-xs font-medium text-[#FFFFFF]">
                    {displayCompany.instagramHandle}
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-[10px] tracking-[0.16em] text-[#9AA2AA] uppercase">
                    Business Hours
                  </dt>
                  <dd className="mt-1 text-xs font-medium text-[#FFFFFF]">
                    {displayCompany.businessHours}
                  </dd>
                </div>
              </div>
            </dl>
          </div>

          {/* Right: Dark Enquiry Form Container */}
          <div className="min-w-0 rounded-lg border border-[#343A40] bg-[#1C2023] p-6 shadow-[0_22px_54px_-24px_rgba(0,0,0,0.85)] sm:p-8 lg:col-span-8 lg:p-10">
            <form noValidate onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 gap-x-6 gap-y-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="enquiry-first-name"
                    className="block font-mono text-[10px] font-semibold tracking-[0.16em] text-[#FFFFFF] uppercase"
                  >
                    First Name *
                  </label>
                  <input
                    id="enquiry-first-name"
                    name="firstName"
                    type="text"
                    value={firstName}
                    onChange={(e) => {
                      setFirstName(e.target.value);
                      clearFieldError("firstName");
                    }}
                    placeholder="First name"
                    aria-invalid={Boolean(errors.firstName)}
                    className={cn(
                      inputBase,
                      errors.firstName
                        ? "border-red-500 focus:border-red-500 focus:ring-red-500/20"
                        : "border-[#343A40] focus:border-[#FF6B26] focus:ring-[#FF6B26]/20"
                    )}
                  />
                  {errors.firstName && (
                    <p className="mt-1.5 text-xs font-medium text-red-400">
                      {errors.firstName}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="enquiry-last-name"
                    className="block font-mono text-[10px] font-semibold tracking-[0.16em] text-[#FFFFFF] uppercase"
                  >
                    Last Name *
                  </label>
                  <input
                    id="enquiry-last-name"
                    name="lastName"
                    type="text"
                    value={lastName}
                    onChange={(e) => {
                      setLastName(e.target.value);
                      clearFieldError("lastName");
                    }}
                    placeholder="Last name"
                    aria-invalid={Boolean(errors.lastName)}
                    className={cn(
                      inputBase,
                      errors.lastName
                        ? "border-red-500 focus:border-red-500 focus:ring-red-500/20"
                        : "border-[#343A40] focus:border-[#FF6B26] focus:ring-[#FF6B26]/20"
                    )}
                  />
                  {errors.lastName && (
                    <p className="mt-1.5 text-xs font-medium text-red-400">
                      {errors.lastName}
                    </p>
                  )}
                </div>

                <div className="sm:col-span-2">
                  <label
                    htmlFor="enquiry-company"
                    className="block font-mono text-[10px] font-semibold tracking-[0.16em] text-[#FFFFFF] uppercase"
                  >
                    Company Name *
                  </label>
                  <input
                    id="enquiry-company"
                    name="companyName"
                    type="text"
                    value={companyName}
                    onChange={(e) => {
                      setCompanyName(e.target.value);
                      clearFieldError("companyName");
                    }}
                    placeholder="Builder, hardware shop, or company name"
                    aria-invalid={Boolean(errors.companyName)}
                    className={cn(
                      inputBase,
                      errors.companyName
                        ? "border-red-500 focus:border-red-500 focus:ring-red-500/20"
                        : "border-[#343A40] focus:border-[#FF6B26] focus:ring-[#FF6B26]/20"
                    )}
                  />
                  {errors.companyName && (
                    <p className="mt-1.5 text-xs font-medium text-red-400">
                      {errors.companyName}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="enquiry-email"
                    className="block font-mono text-[10px] font-semibold tracking-[0.16em] text-[#FFFFFF] uppercase"
                  >
                    Email Address *
                  </label>
                  <input
                    id="enquiry-email"
                    name="email"
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      clearFieldError("email");
                    }}
                    placeholder="you@company.com"
                    aria-invalid={Boolean(errors.email)}
                    className={cn(
                      inputBase,
                      errors.email
                        ? "border-red-500 focus:border-red-500 focus:ring-red-500/20"
                        : "border-[#343A40] focus:border-[#FF6B26] focus:ring-[#FF6B26]/20"
                    )}
                  />
                  {errors.email && (
                    <p className="mt-1.5 text-xs font-medium text-red-400">
                      {errors.email}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="enquiry-phone"
                    className="block font-mono text-[10px] font-semibold tracking-[0.16em] text-[#FFFFFF] uppercase"
                  >
                    Phone Number *
                  </label>
                  <input
                    id="enquiry-phone"
                    name="phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => {
                      setPhone(e.target.value);
                      clearFieldError("phone");
                    }}
                    placeholder="+91 ..."
                    aria-invalid={Boolean(errors.phone)}
                    className={cn(
                      inputBase,
                      errors.phone
                        ? "border-red-500 focus:border-red-500 focus:ring-red-500/20"
                        : "border-[#343A40] focus:border-[#FF6B26] focus:ring-[#FF6B26]/20"
                    )}
                  />
                  {errors.phone && (
                    <p className="mt-1.5 text-xs font-medium text-red-400">
                      {errors.phone}
                    </p>
                  )}
                </div>

                <div className="sm:col-span-2">
                  <label
                    htmlFor="enquiry-product"
                    className="block font-mono text-[10px] font-semibold tracking-[0.16em] text-[#FFFFFF] uppercase"
                  >
                    Product Selection *
                  </label>
                  <select
                    id="enquiry-product"
                    name="productSelection"
                    value={productSelection}
                    onChange={(e) => {
                      onProductSelectionChange(e.target.value);
                      setPreparedPayload(null);
                    }}
                    className="mt-1.5 h-11 w-full rounded-md border border-[#343A40] bg-[#151719] px-3.5 text-sm text-[#FFFFFF] transition-all focus:border-[#FF6B26] focus:bg-[#111315] focus:ring-2 focus:ring-[#FF6B26]/20 focus:outline-none"
                  >
                    {productOptions.map((option) => (
                      <option key={option} value={option} className="bg-[#151719] text-[#FFFFFF]">
                        {option}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="enquiry-quantity"
                    className="block font-mono text-[10px] font-semibold tracking-[0.16em] text-[#FFFFFF] uppercase"
                  >
                    Required Quantity *
                  </label>
                  <input
                    id="enquiry-quantity"
                    name="requiredQuantity"
                    type="text"
                    value={requiredQuantity}
                    onChange={(e) => {
                      setRequiredQuantity(e.target.value);
                      clearFieldError("requiredQuantity");
                    }}
                    placeholder="Enter required quantity"
                    aria-invalid={Boolean(errors.requiredQuantity)}
                    className={cn(
                      inputBase,
                      errors.requiredQuantity
                        ? "border-red-500 focus:border-red-500 focus:ring-red-500/20"
                        : "border-[#343A40] focus:border-[#FF6B26] focus:ring-[#FF6B26]/20"
                    )}
                  />
                  {errors.requiredQuantity && (
                    <p className="mt-1.5 text-xs font-medium text-red-400">
                      {errors.requiredQuantity}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="enquiry-location"
                    className="block font-mono text-[10px] font-semibold tracking-[0.16em] text-[#FFFFFF] uppercase"
                  >
                    Delivery Location *
                  </label>
                  <input
                    id="enquiry-location"
                    name="deliveryLocation"
                    type="text"
                    value={deliveryLocation}
                    onChange={(e) => {
                      setDeliveryLocation(e.target.value);
                      clearFieldError("deliveryLocation");
                    }}
                    placeholder="City / District / Site"
                    aria-invalid={Boolean(errors.deliveryLocation)}
                    className={cn(
                      inputBase,
                      errors.deliveryLocation
                        ? "border-red-500 focus:border-red-500 focus:ring-red-500/20"
                        : "border-[#343A40] focus:border-[#FF6B26] focus:ring-[#FF6B26]/20"
                    )}
                  />
                  {errors.deliveryLocation && (
                    <p className="mt-1.5 text-xs font-medium text-red-400">
                      {errors.deliveryLocation}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="enquiry-details"
                  className="block font-mono text-[10px] font-semibold tracking-[0.16em] text-[#FFFFFF] uppercase"
                >
                  Inquiry Details *
                </label>
                <textarea
                  id="enquiry-details"
                  name="inquiryDetails"
                  rows={4}
                  value={inquiryDetails}
                  onChange={(e) => {
                    setInquiryDetails(e.target.value);
                    clearFieldError("inquiryDetails");
                  }}
                  placeholder="Share product details, quantities, and delivery schedule..."
                  aria-invalid={Boolean(errors.inquiryDetails)}
                  className={cn(
                    "mt-1.5 w-full rounded-md border bg-[#151719] px-3.5 py-3 text-sm text-[#FFFFFF] placeholder:text-[#7C858E] transition-all focus:bg-[#111315] focus:outline-none focus:ring-2",
                    errors.inquiryDetails
                      ? "border-red-500 focus:border-red-500 focus:ring-red-500/20"
                      : "border-[#343A40] focus:border-[#FF6B26] focus:ring-[#FF6B26]/20"
                  )}
                />
                {errors.inquiryDetails && (
                  <p className="mt-1.5 text-xs font-medium text-red-400">
                    {errors.inquiryDetails}
                  </p>
                )}
              </div>

              <div className="flex flex-col gap-4 border-t border-[#343A40] pt-6 sm:flex-row sm:items-center sm:justify-between">
                <ShinyButton
                  type="submit"
                  size="lg"
                  tone="orange"
                  disabled={submitting}
                >
                  <span>{submitting ? "SUBMITTING..." : "REQUEST A QUOTE"}</span>
                  <ArrowUpRight className="h-4 w-4" />
                </ShinyButton>
                <span className="font-mono text-[11px] text-[#9AA2AA]">
                  Required fields marked *
                </span>
              </div>

              {submitError && (
                <p
                  role="alert"
                  className="rounded-md border border-red-500/50 bg-red-950/40 px-4 py-3 text-xs font-medium text-red-200"
                >
                  {submitError}
                </p>
              )}

              <AnimatePresence>
                {preparedPayload && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.25 }}
                    role="status"
                    className="space-y-3 rounded-md border border-[#FF6B26]/40 border-l-4 border-l-[#FF6B26] bg-[#151719] p-5 text-xs leading-relaxed text-[#B8BEC4]"
                  >
                    <div className="flex items-start gap-2.5">
                      {savedEnquiryId ? (
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#FF6B26]" />
                      ) : (
                        <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#FF6B26]" />
                      )}
                      <p>
                        {savedEnquiryId ? (
                          <>
                            Your enquiry for{" "}
                            <strong className="text-[#FFFFFF]">
                              {preparedPayload.productSelection}
                            </strong>{" "}
                            has been recorded. Our team in Madurai will contact
                            you shortly—you may also follow up directly below:
                          </>
                        ) : (
                          <>
                            Your enquiry for{" "}
                            <strong className="text-[#FFFFFF]">
                              {preparedPayload.productSelection}
                            </strong>{" "}
                            passed validation. Database connection awaits
                            Supabase configuration—please send your enquiry
                            directly via email or phone below:
                          </>
                        )}
                      </p>
                    </div>
                    <div className="flex flex-wrap gap-3 pl-6">
                      <a
                        href={`mailto:${displayCompany.email}?subject=${mailtoSubject}&body=${mailtoBody}`}
                        className="inline-flex items-center gap-1.5 rounded-sm bg-[#FF6B26] px-4 py-2 font-mono text-[11px] font-semibold tracking-wider text-white uppercase transition-colors hover:bg-[#e85a17]"
                      >
                        <Mail className="h-3.5 w-3.5" />
                        <span>Send via Email</span>
                      </a>
                      <a
                        href={`tel:${displayCompany.phone.replace(/\s+/g, "")}`}
                        className="inline-flex items-center gap-1.5 rounded-sm border border-[#343A40] bg-[#1C2023] px-4 py-2 font-mono text-[11px] font-semibold tracking-wider text-[#FFFFFF] uppercase transition-colors hover:border-[#FF6B26] hover:text-[#FF6B26]"
                      >
                        <Phone className="h-3.5 w-3.5 text-[#FF6B26]" />
                        <span>Call {displayCompany.phone}</span>
                      </a>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </form>
          </div>
        </div>
      </Container>
    </section>
  );
}
