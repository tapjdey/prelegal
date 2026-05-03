"use client";

import { PDFDownloadLink } from "@react-pdf/renderer";
import { NdaFormData } from "../types/nda";
import { NdaPdfDocument } from "./NdaPdf";

interface PdfDownloadButtonProps {
  data: NdaFormData;
}

function filename(data: NdaFormData): string {
  const p1 = data.party1.company?.replace(/\s+/g, "-") || "Party1";
  const p2 = data.party2.company?.replace(/\s+/g, "-") || "Party2";
  const date = data.effectiveDate || new Date().toISOString().split("T")[0];
  return `Mutual-NDA_${p1}_${p2}_${date}.pdf`;
}

export default function PdfDownloadButton({ data }: PdfDownloadButtonProps) {
  return (
    <PDFDownloadLink
      document={<NdaPdfDocument data={data} />}
      fileName={filename(data)}
    >
      {({ loading }) => (
        <button
          disabled={loading}
          className="bg-blue-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-wait focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
        >
          {loading ? "Preparing PDF..." : "Download PDF"}
        </button>
      )}
    </PDFDownloadLink>
  );
}
