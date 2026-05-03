"use client";

import { useForm, UseFormRegister, FieldErrors } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { NdaFormData } from "../types/nda";

const partySchema = z.object({
  company: z.string().min(1, "Company name is required"),
  signatoryName: z.string().min(1, "Signatory name is required"),
  title: z.string().min(1, "Title is required"),
  noticeAddress: z.string().min(1, "Notice address is required"),
});

const ndaSchema = z.object({
  purpose: z.string().min(1, "Purpose is required"),
  effectiveDate: z.string().min(1, "Effective date is required"),
  mndaTermType: z.enum(["expires", "until_terminated"]),
  mndaTermYears: z.number().min(1).max(10),
  confidentialityTermType: z.enum(["years", "perpetuity"]),
  confidentialityTermYears: z.number().min(1).max(10),
  governingLaw: z.string().min(1, "Governing law state is required"),
  jurisdiction: z.string().min(1, "Jurisdiction is required"),
  modifications: z.string(),
  party1: partySchema,
  party2: partySchema,
});

type NdaFormInput = z.infer<typeof ndaSchema>;

interface NdaFormProps {
  onSubmit: (data: NdaFormData) => void;
  defaultValues?: Partial<NdaFormData>;
}

export default function NdaForm({ onSubmit, defaultValues }: NdaFormProps) {
  const today = new Date().toISOString().split("T")[0];

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<NdaFormInput>({
    resolver: zodResolver(ndaSchema),
    defaultValues: {
      purpose: "Evaluating whether to enter into a business relationship with the other party.",
      effectiveDate: today,
      mndaTermType: "expires",
      mndaTermYears: 1,
      confidentialityTermType: "years",
      confidentialityTermYears: 1,
      modifications: "",
      ...defaultValues,
    },
  });

  const mndaTermType = watch("mndaTermType");
  const confidentialityTermType = watch("confidentialityTermType");

  return (
    <form onSubmit={handleSubmit((data) => onSubmit(data))} className="space-y-8">
      {/* Agreement Details */}
      <section>
        <h2 className="text-lg font-semibold text-gray-900 mb-4 pb-2 border-b border-gray-200">
          Agreement Details
        </h2>
        <div className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Purpose
              <span className="ml-1 text-xs font-normal text-gray-500">
                — How Confidential Information may be used
              </span>
            </label>
            <textarea
              {...register("purpose")}
              rows={3}
              className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            {errors.purpose && (
              <p className="mt-1 text-xs text-red-600">{errors.purpose.message}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Effective Date
            </label>
            <input
              type="date"
              {...register("effectiveDate")}
              className="rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            {errors.effectiveDate && (
              <p className="mt-1 text-xs text-red-600">{errors.effectiveDate.message}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              MNDA Term
              <span className="ml-1 text-xs font-normal text-gray-500">
                — The length of this MNDA
              </span>
            </label>
            <div className="space-y-2">
              <label className="flex items-center gap-3">
                <input
                  type="radio"
                  {...register("mndaTermType")}
                  value="expires"
                  className="text-blue-600"
                />
                <span className="text-sm text-gray-700 flex items-center gap-2">
                  Expires
                  <input
                    type="number"
                    {...register("mndaTermYears", { valueAsNumber: true })}
                    min={1}
                    max={10}
                    disabled={mndaTermType !== "expires"}
                    className="w-16 rounded border border-gray-300 px-2 py-1 text-sm disabled:bg-gray-100 disabled:text-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                  year(s) from Effective Date
                </span>
              </label>
              <label className="flex items-center gap-3">
                <input
                  type="radio"
                  {...register("mndaTermType")}
                  value="until_terminated"
                  className="text-blue-600"
                />
                <span className="text-sm text-gray-700">
                  Continues until terminated in accordance with the terms of the MNDA
                </span>
              </label>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Term of Confidentiality
              <span className="ml-1 text-xs font-normal text-gray-500">
                — How long Confidential Information is protected
              </span>
            </label>
            <div className="space-y-2">
              <label className="flex items-center gap-3">
                <input
                  type="radio"
                  {...register("confidentialityTermType")}
                  value="years"
                  className="text-blue-600"
                />
                <span className="text-sm text-gray-700 flex items-center gap-2">
                  <input
                    type="number"
                    {...register("confidentialityTermYears", { valueAsNumber: true })}
                    min={1}
                    max={10}
                    disabled={confidentialityTermType !== "years"}
                    className="w-16 rounded border border-gray-300 px-2 py-1 text-sm disabled:bg-gray-100 disabled:text-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                  year(s) from Effective Date, but in the case of trade secrets until
                  Confidential Information is no longer considered a trade secret under
                  applicable laws
                </span>
              </label>
              <label className="flex items-center gap-3">
                <input
                  type="radio"
                  {...register("confidentialityTermType")}
                  value="perpetuity"
                  className="text-blue-600"
                />
                <span className="text-sm text-gray-700">In perpetuity</span>
              </label>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Governing Law
                <span className="ml-1 text-xs font-normal text-gray-500">— State</span>
              </label>
              <input
                type="text"
                {...register("governingLaw")}
                placeholder="e.g. Delaware"
                className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              {errors.governingLaw && (
                <p className="mt-1 text-xs text-red-600">{errors.governingLaw.message}</p>
              )}
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Jurisdiction
              </label>
              <input
                type="text"
                {...register("jurisdiction")}
                placeholder="e.g. New Castle, DE"
                className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              {errors.jurisdiction && (
                <p className="mt-1 text-xs text-red-600">{errors.jurisdiction.message}</p>
              )}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              MNDA Modifications
              <span className="ml-1 text-xs font-normal text-gray-500">— Optional</span>
            </label>
            <textarea
              {...register("modifications")}
              rows={3}
              placeholder="List any modifications to the MNDA standard terms..."
              className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>
      </section>

      {/* Party 1 */}
      <PartySection label="Party 1" prefix="party1" register={register} errors={errors} />

      {/* Party 2 */}
      <PartySection label="Party 2" prefix="party2" register={register} errors={errors} />

      <div className="pt-4">
        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-3 px-6 rounded-md font-medium hover:bg-blue-700 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
        >
          Generate Document
        </button>
      </div>
    </form>
  );
}

interface PartySectionProps {
  label: string;
  prefix: "party1" | "party2";
  register: UseFormRegister<NdaFormInput>;
  errors: FieldErrors<NdaFormInput>;
}

function PartySection({ label, prefix, register, errors }: PartySectionProps) {
  const e = errors[prefix] ?? {};
  return (
    <section>
      <h2 className="text-lg font-semibold text-gray-900 mb-4 pb-2 border-b border-gray-200">
        {label}
      </h2>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Company</label>
          <input
            type="text"
            {...register(`${prefix}.company`)}
            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          {e.company && <p className="mt-1 text-xs text-red-600">{e.company.message}</p>}
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Signatory Name</label>
          <input
            type="text"
            {...register(`${prefix}.signatoryName`)}
            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          {e.signatoryName && (
            <p className="mt-1 text-xs text-red-600">{e.signatoryName.message}</p>
          )}
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
          <input
            type="text"
            {...register(`${prefix}.title`)}
            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          {e.title && <p className="mt-1 text-xs text-red-600">{e.title.message}</p>}
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Notice Address</label>
          <input
            type="text"
            {...register(`${prefix}.noticeAddress`)}
            placeholder="Email or postal address"
            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          {e.noticeAddress && (
            <p className="mt-1 text-xs text-red-600">{e.noticeAddress.message}</p>
          )}
        </div>
      </div>
    </section>
  );
}
