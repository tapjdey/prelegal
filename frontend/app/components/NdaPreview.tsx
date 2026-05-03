"use client";

import { NdaFormData } from "../types/nda";
import {
  formatDate,
  mndaTermLabel,
  confidentialityTermLabel,
  fillStandardTerms,
} from "../lib/nda-content";

interface NdaPreviewProps {
  data: NdaFormData;
}

function renderStandardTerms(data: NdaFormData): React.ReactNode[] {
  return fillStandardTerms(data)
    .split("\n\n")
    .map((paragraph, i) => (
      <p key={i} className="mb-4 text-sm leading-relaxed">
        {renderInlineBold(paragraph)}
      </p>
    ));
}

function renderInlineBold(text: string): React.ReactNode[] {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, i) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return <strong key={i}>{part.slice(2, -2)}</strong>;
    }
    return <span key={i}>{part}</span>;
  });
}

export default function NdaPreview({ data }: NdaPreviewProps) {
  return (
    <div className="font-serif text-gray-900 max-w-3xl mx-auto">
      {/* Cover Page */}
      <div className="mb-12">
        <h1 className="text-2xl font-bold text-center mb-8">
          Mutual Non-Disclosure Agreement
        </h1>

        <div className="mb-6 p-4 bg-gray-50 rounded border border-gray-200 text-sm">
          <p className="font-sans text-gray-600">
            This Mutual Non-Disclosure Agreement (the "MNDA") consists of: (1) this Cover Page
            ("Cover Page") and (2) the Common Paper Mutual NDA Standard Terms Version 1.0
            ("Standard Terms") identical to those posted at commonpaper.com/standards/mutual-nda/1.0.
            Any modifications of the Standard Terms should be made on the Cover Page, which will
            control over conflicts with the Standard Terms.
          </p>
        </div>

        <table className="w-full text-sm border-collapse mb-6">
          <tbody>
            <CoverRow
              label="Purpose"
              sublabel="How Confidential Information may be used"
              value={data.purpose}
            />
            <CoverRow label="Effective Date" value={formatDate(data.effectiveDate)} />
            <CoverRow
              label="MNDA Term"
              sublabel="The length of this MNDA"
              value={mndaTermLabel(data)}
            />
            <CoverRow
              label="Term of Confidentiality"
              sublabel="How long Confidential Information is protected"
              value={confidentialityTermLabel(data)}
            />
            <CoverRow
              label="Governing Law & Jurisdiction"
              value={
                <>
                  <div>
                    <span className="font-semibold">Governing Law:</span>{" "}
                    {data.governingLaw || "[Fill in state]"}
                  </div>
                  <div>
                    <span className="font-semibold">Jurisdiction:</span>{" "}
                    {data.jurisdiction || "[Fill in jurisdiction]"}
                  </div>
                </>
              }
            />
            {data.modifications && (
              <CoverRow label="MNDA Modifications" value={data.modifications} />
            )}
          </tbody>
        </table>

        <p className="text-sm mb-6 font-sans">
          By signing this Cover Page, each party agrees to enter into this MNDA as of the
          Effective Date.
        </p>

        {/* Signature Table */}
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr>
              <th className="border border-gray-300 p-2 text-left w-1/3 bg-gray-50 font-sans font-semibold"></th>
              <th className="border border-gray-300 p-2 text-center w-1/3 bg-gray-50 font-sans font-semibold">
                {data.party1.company || "PARTY 1"}
              </th>
              <th className="border border-gray-300 p-2 text-center w-1/3 bg-gray-50 font-sans font-semibold">
                {data.party2.company || "PARTY 2"}
              </th>
            </tr>
          </thead>
          <tbody>
            <SignatureRow
              label="Signature"
              value1={<div className="h-8" />}
              value2={<div className="h-8" />}
            />
            <SignatureRow
              label="Print Name"
              value1={data.party1.signatoryName}
              value2={data.party2.signatoryName}
            />
            <SignatureRow label="Title" value1={data.party1.title} value2={data.party2.title} />
            <SignatureRow
              label="Company"
              value1={data.party1.company}
              value2={data.party2.company}
            />
            <SignatureRow
              label={
                <span>
                  Notice Address
                  <br />
                  <span className="font-normal text-xs text-gray-500">
                    Use either email or postal address
                  </span>
                </span>
              }
              value1={data.party1.noticeAddress}
              value2={data.party2.noticeAddress}
            />
            <SignatureRow
              label="Date"
              value1={<div className="h-6" />}
              value2={<div className="h-6" />}
            />
          </tbody>
        </table>

        <p className="text-xs text-gray-500 mt-4 font-sans">
          Common Paper Mutual Non-Disclosure Agreement (Version 1.0) free to use under CC BY 4.0.
        </p>
      </div>

      {/* Standard Terms */}
      <div>
        <h2 className="text-xl font-bold mb-6 text-center">Standard Terms</h2>
        {renderStandardTerms(data)}
        <p className="text-xs text-gray-500 mt-8 font-sans">
          Common Paper Mutual Non-Disclosure Agreement{" "}
          <span className="underline">Version 1.0</span> free to use under{" "}
          <span className="underline">CC BY 4.0</span>.
        </p>
      </div>
    </div>
  );
}

interface CoverRowProps {
  label: string;
  sublabel?: string;
  value: React.ReactNode;
}

function CoverRow({ label, sublabel, value }: CoverRowProps) {
  return (
    <tr>
      <td className="border border-gray-300 p-3 align-top font-sans font-semibold text-gray-700 w-1/3 bg-gray-50">
        {label}
        {sublabel && (
          <div className="text-xs font-normal text-gray-500 mt-0.5">{sublabel}</div>
        )}
      </td>
      <td className="border border-gray-300 p-3 align-top font-sans text-gray-900">{value}</td>
    </tr>
  );
}

interface SignatureRowProps {
  label: React.ReactNode;
  value1: React.ReactNode;
  value2: React.ReactNode;
}

function SignatureRow({ label, value1, value2 }: SignatureRowProps) {
  return (
    <tr>
      <td className="border border-gray-300 p-2 font-sans font-semibold text-gray-700 bg-gray-50 align-top">
        {label}
      </td>
      <td className="border border-gray-300 p-2 font-sans text-center align-top">{value1}</td>
      <td className="border border-gray-300 p-2 font-sans text-center align-top">{value2}</td>
    </tr>
  );
}
