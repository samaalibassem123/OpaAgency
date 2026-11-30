"use client";

import React from "react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import { Sparkles, FileText } from "lucide-react";
import { ContactFieldErrors } from "../../types";

interface ContactStepDetailsProps {
  paperFinishPreference?: string;
  projectDetails?: string;
  errors?: ContactFieldErrors;
  onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
}

export function ContactStepDetails({
  paperFinishPreference,
  projectDetails,
  errors,
  onChange,
}: ContactStepDetailsProps) {
  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-0.5">
        <label className="text-[13px] sm:text-xs uppercase tracking-wider text-slate-900 font-bold">
          4. Spécifications &amp; Finitions d&apos;Atelier
        </label>
        <span className="text-[10px] sm:text-[11px] text-slate-500">Optionnel — personnalisation sur-mesure</span>
      </div>

      <div className="space-y-4">
        <div className="space-y-1.5">
          <label
            htmlFor="paperFinishPreference"
            className={cn("text-xs font-semibold flex items-center gap-1.5", errors?.paperFinishPreference ? "text-red-600" : "text-slate-800")}
          >
            <Sparkles className={cn("w-3.5 h-3.5 shrink-0", errors?.paperFinishPreference ? "text-red-600" : "text-[#D41A78]")} />
            <span>Finitions d&apos;Art &amp; Papiers Spécifiques</span>
          </label>
          <Input
            type="text"
            id="paperFinishPreference"
            name="paperFinishPreference"
            aria-invalid={Boolean(errors?.paperFinishPreference)}
            placeholder="Ex : Dorure or à chaud, gaufrage 3D, vernis sélectif, papier 400g..."
            value={paperFinishPreference}
            onChange={onChange}
            className={cn(
              "rounded-xl text-base sm:text-sm text-slate-900 placeholder:text-slate-400 h-11 sm:h-12 transition-all px-3.5 sm:px-4",
              errors?.paperFinishPreference
                ? "bg-red-50/60 border-red-500 focus:bg-white focus:border-red-600 focus:ring-1 focus:ring-red-500"
                : "bg-slate-50/60 border-slate-200 focus:bg-white focus:border-slate-900 focus:ring-1 focus:ring-slate-900"
            )}
          />
          {errors?.paperFinishPreference && (
            <p className="text-[11px] font-medium text-red-600">{errors.paperFinishPreference}</p>
          )}
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="projectDetails"
            className={cn("text-xs font-semibold flex items-center gap-1.5", errors?.projectDetails ? "text-red-600" : "text-slate-800")}
          >
            <FileText className={cn("w-3.5 h-3.5 shrink-0", errors?.projectDetails ? "text-red-600" : "text-slate-500")} />
            <span>Détails Techniques, Dimensions ou Contraintes</span>
          </label>
          <Textarea
            id="projectDetails"
            name="projectDetails"
            rows={3}
            aria-invalid={Boolean(errors?.projectDetails)}
            placeholder="Dimensions en mm, type de fermeture, contraintes de livraison..."
            value={projectDetails}
            onChange={onChange}
            className={cn(
              "rounded-xl text-base sm:text-sm text-slate-900 placeholder:text-slate-400 resize-none min-h-[80px] sm:min-h-[96px] p-3 sm:p-4 transition-all",
              errors?.projectDetails
                ? "bg-red-50/60 border-red-500 focus:bg-white focus:border-red-600 focus:ring-1 focus:ring-red-500"
                : "bg-slate-50/60 border-slate-200 focus:bg-white focus:border-slate-900 focus:ring-1 focus:ring-slate-900"
            )}
          />
          {errors?.projectDetails && (
            <p className="text-[11px] font-medium text-red-600">{errors.projectDetails}</p>
          )}
        </div>
      </div>
    </div>
  );
}
