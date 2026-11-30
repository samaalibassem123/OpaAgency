"use client";

import React from "react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Sparkles, FileText } from "lucide-react";

interface ContactStepDetailsProps {
  paperFinishPreference?: string;
  projectDetails?: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
}

export function ContactStepDetails({
  paperFinishPreference,
  projectDetails,
  onChange,
}: ContactStepDetailsProps) {
  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-0.5">
        <label className="text-[14px] sm:text-xs uppercase tracking-wider text-slate-900 font-bold">
          4. Spécifications &amp; Finitions d&apos;Atelier
        </label>
        <span className="text-[10px] sm:text-[11px] text-slate-500">Optionnel — personnalisation sur-mesure</span>
      </div>

      <div className="space-y-4">
        <div className="space-y-2">
          <label
            htmlFor="paperFinishPreference"
            className="text-xs font-semibold text-slate-800 flex items-center gap-1.5"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#D41A78] shrink-0" />
            <span>Finitions d&apos;Art &amp; Papiers Spécifiques</span>
          </label>
          <Input
            type="text"
            id="paperFinishPreference"
            name="paperFinishPreference"
            placeholder="Ex : Dorure or à chaud, gaufrage 3D, vernis sélectif, papier 400g..."
            value={paperFinishPreference}
            onChange={onChange}
            className="rounded-xl bg-slate-50/60 border-slate-200 focus:bg-white focus:border-slate-900 focus:ring-1 focus:ring-slate-900 text-base sm:text-sm text-slate-900 placeholder:text-slate-400 h-11 sm:h-12 transition-all px-3.5 sm:px-4"
          />
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="projectDetails"
            className="text-xs font-semibold text-slate-800 flex items-center gap-1.5"
          >
            <FileText className="w-3.5 h-3.5 text-slate-500 shrink-0" />
            <span>Détails Techniques, Dimensions ou Contraintes</span>
          </label>
          <Textarea
            id="projectDetails"
            name="projectDetails"
            rows={3}
            placeholder="Dimensions en mm, type de fermeture, contraintes de livraison..."
            value={projectDetails}
            onChange={onChange}
            className="rounded-xl bg-slate-50/60 border-slate-200 focus:bg-white focus:border-slate-900 focus:ring-1 focus:ring-slate-900 text-base sm:text-sm text-slate-900 placeholder:text-slate-400 resize-none min-h-[80px] sm:min-h-[96px] p-3 sm:p-4 transition-all"
          />
        </div>
      </div>
    </div>
  );
}
