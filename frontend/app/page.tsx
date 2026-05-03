"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { NdaFormData } from "./types/nda";
import NdaForm from "./components/NdaForm";
import NdaPreview from "./components/NdaPreview";

const PdfDownloadButton = dynamic(() => import("./components/PdfDownloadButton"), {
  ssr: false,
  loading: () => (
    <button
      disabled
      className="bg-blue-600 text-white px-4 py-2 rounded-md text-sm font-medium opacity-50"
    >
      Loading PDF...
    </button>
  ),
});

type View = "form" | "preview";

export default function Home() {
  const [view, setView] = useState<View>("form");
  const [formData, setFormData] = useState<NdaFormData | null>(null);

  function handleFormSubmit(data: NdaFormData) {
    setFormData(data);
    setView("preview");
  }

  function handleEdit() {
    setView("form");
  }

  return (
    <main className="min-h-screen bg-gray-50">
      {view === "form" ? (
        <div className="max-w-2xl mx-auto py-12 px-4">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900">Mutual NDA Creator</h1>
            <p className="mt-2 text-gray-600">
              Fill in the details below to generate a Mutual Non-Disclosure Agreement.
            </p>
          </div>
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8">
            <NdaForm onSubmit={handleFormSubmit} defaultValues={formData ?? undefined} />
          </div>
        </div>
      ) : (
        <div>
          <div className="sticky top-0 z-10 bg-white border-b border-gray-200 shadow-sm">
            <div className="max-w-4xl mx-auto px-4 py-3 flex items-center justify-between">
              <button
                onClick={handleEdit}
                className="flex items-center gap-2 text-sm text-gray-600 hover:text-gray-900 transition-colors"
              >
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 19l-7-7 7-7"
                  />
                </svg>
                Edit Details
              </button>
              <span className="text-sm font-medium text-gray-700">
                Mutual Non-Disclosure Agreement
              </span>
              {formData && <PdfDownloadButton data={formData} />}
            </div>
          </div>

          <div className="max-w-4xl mx-auto py-10 px-4">
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-12">
              {formData && <NdaPreview data={formData} />}
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
