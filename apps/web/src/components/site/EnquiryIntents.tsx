"use client";

import { useSearchParams } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { enquiryIntents } from "@/data/credibility";

export function EnquiryIntents({ emailFallback }: { emailFallback: string }) {
  const params = useSearchParams();
  const selected = params.get("intent");
  const doc = params.get("doc");

  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {enquiryIntents.map((intent) => {
        const isActive = selected === intent.slug;
        const body = [
          `Enquiry type: ${intent.title}`,
          doc && intent.slug === "credentials" ? `Document requested: ${doc}` : "",
          "",
          "Organisation:",
          "Name:",
          "Role:",
          "Telephone:",
          "",
          "How can we help?",
        ]
          .filter(Boolean)
          .join("\n");
        const href = `mailto:${intent.email}?subject=${encodeURIComponent(intent.subject)}&body=${encodeURIComponent(body)}`;
        return (
          <a
            key={intent.slug}
            href={href}
            className={`group flex flex-col gap-2 rounded-[14px] border p-6 transition-colors ${
              isActive
                ? "border-teal bg-teal/5"
                : "border-divider bg-white hover:border-teal/50"
            }`}
          >
            <div className="flex items-start justify-between gap-4">
              <h3 className="t-h5 text-navy group-hover:text-teal transition-colors">{intent.title}</h3>
              <ArrowRight size={18} strokeWidth={1.7} className="text-teal shrink-0 mt-1" aria-hidden="true" />
            </div>
            <p className="t-body-sm text-slate">{intent.description}</p>
            <span className="t-meta text-slate mt-2">Opens your email app · {intent.email}</span>
          </a>
        );
      })}
      <p className="sm:col-span-2 t-meta text-slate">
        Prefer to write directly? Email{" "}
        <a href={`mailto:${emailFallback}`} className="text-navy underline underline-offset-4 hover:text-teal">
          {emailFallback}
        </a>
        . We respond within one business day.
      </p>
    </div>
  );
}
