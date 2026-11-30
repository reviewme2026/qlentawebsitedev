"use client";

import React, { createContext, useCallback, useContext, useEffect, useState } from "react";
import { X } from "lucide-react";
import { EnquiryForm } from "./EnquiryForm";
import { QlentaLogo } from "./QlentaLogo";

export interface OpenEnquiryOptions {
  source?: string;
  defaultSolution?: string;
  defaultIndustry?: string;
  packageTier?: string;
  heading?: string;
  subheading?: string;
}

interface EnquiryContextValue {
  openEnquiry: (options?: OpenEnquiryOptions) => void;
  closeEnquiry: () => void;
}

const EnquiryContext = createContext<EnquiryContextValue | null>(null);

export function useEnquiryModal() {
  const ctx = useContext(EnquiryContext);
  if (!ctx) {
    throw new Error("useEnquiryModal must be used inside EnquiryModalProvider");
  }
  return ctx;
}

export function EnquiryModalProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [options, setOptions] = useState<OpenEnquiryOptions>({});

  const openEnquiry = useCallback((opts?: OpenEnquiryOptions) => {
    setOptions(opts || {});
    setIsOpen(true);
  }, []);

  const closeEnquiry = useCallback(() => {
    setIsOpen(false);
  }, []);

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") setIsOpen(false);
    }
    if (isOpen) {
      document.addEventListener("keydown", onKeyDown);
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  return (
    <EnquiryContext.Provider value={{ openEnquiry, closeEnquiry }}>
      {children}

      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#080F35]/65 backdrop-blur-sm p-3 sm:p-6 overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-labelledby="qlenta-enquiry-modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) closeEnquiry();
          }}
        >
          <div className="relative my-auto w-full max-w-2xl rounded-3xl border border-[#E2E8F0] bg-white p-5 sm:p-8 shadow-2xl">
            <div className="mb-5 flex items-start justify-between gap-4 border-b border-[#E2E8F0] pb-4">
              <div>
                <div className="mb-2">
                  <QlentaLogo size="sm" linked={false} />
                </div>
                <h2
                  id="qlenta-enquiry-modal-title"
                  className="text-xl sm:text-2xl font-bold text-[#0B1B6F]"
                >
                  {options.heading || "Get Started With Qlenta"}
                </h2>
                <p className="mt-1 text-sm text-[#475569]">
                  {options.subheading ||
                    "Tell us about your call workflows and our team will design a tailored AI voice agent plan for your business."}
                </p>
              </div>
              <button
                type="button"
                onClick={closeEnquiry}
                aria-label="Close enquiry modal"
                className="rounded-xl border border-[#E2E8F0] p-2 text-[#475569] transition hover:bg-[#F8FAFC] hover:text-[#0B1B6F] cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <EnquiryForm
              key={`${options.source || "modal"}-${options.defaultSolution || ""}-${options.packageTier || ""}`}
              compact
              source={options.source || "get-started-modal"}
              defaultSolution={options.defaultSolution}
              defaultIndustry={options.defaultIndustry}
              packageTier={options.packageTier}
            />
          </div>
        </div>
      )}
    </EnquiryContext.Provider>
  );
}
