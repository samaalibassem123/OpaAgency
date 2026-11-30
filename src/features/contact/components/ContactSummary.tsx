"use client";

import React from "react";
import { ContactFormData } from "../types";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Layers, PackageCheck, UserCheck } from "lucide-react";

interface ContactSummaryProps {
  formData: ContactFormData;
}

export function ContactSummary({ formData }: ContactSummaryProps) {
  const hasService = Boolean(formData.serviceType);
  const hasQuantity = Boolean(formData.quantity);
  const hasContact = Boolean(formData.fullName || formData.phone);

  if (!hasService && !hasQuantity && !hasContact) {
    return null;
  }

  return (
    <Card className="p-3.5 sm:p-5 rounded-xl sm:rounded-2xl bg-slate-50/70 border-slate-200/80 shadow-none space-y-2.5 sm:space-y-3">
      <div className="flex items-center justify-between gap-2">
        <span className="text-[11px] sm:text-xs uppercase tracking-wider text-slate-600 font-bold">
          Récapitulatif de votre sélection
        </span>
        <Badge variant="outline" className="text-[10px] sm:text-[11px] font-semibold text-slate-600 bg-white border-slate-200 px-2 py-0.5 shrink-0">
          Chiffrage sous 24h
        </Badge>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 sm:gap-3">
        <div className="flex items-center gap-2.5 sm:gap-3 p-3 rounded-lg sm:rounded-xl bg-white border border-slate-200/80 shadow-sm min-w-0">
          <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-[#2DB8D3]/10 flex items-center justify-center shrink-0">
            <Layers className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#2DB8D3]" />
          </div>
          <div className="min-w-0 flex-1">
            <span className="text-[9px] sm:text-[10px] uppercase tracking-wider text-slate-400 font-bold block leading-none mb-0.5 sm:mb-1">
              Domaine
            </span>
            <span className="text-xs sm:text-xs font-bold text-slate-900 truncate block">
              {formData.serviceType || "—"}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2.5 sm:gap-3 p-3 rounded-lg sm:rounded-xl bg-white border border-slate-200/80 shadow-sm min-w-0">
          <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-[#D41A78]/10 flex items-center justify-center shrink-0">
            <PackageCheck className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#D41A78]" />
          </div>
          <div className="min-w-0 flex-1">
            <span className="text-[9px] sm:text-[10px] uppercase tracking-wider text-slate-400 font-bold block leading-none mb-0.5 sm:mb-1">
              Tirage
            </span>
            <span className="text-xs sm:text-xs font-bold text-slate-900 truncate block">
              {formData.quantity || "—"}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2.5 sm:gap-3 p-3 rounded-lg sm:rounded-xl bg-white border border-slate-200/80 shadow-sm min-w-0">
          <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-[#F3C215]/15 flex items-center justify-center shrink-0">
            <UserCheck className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#A87900]" />
          </div>
          <div className="min-w-0 flex-1">
            <span className="text-[9px] sm:text-[10px] uppercase tracking-wider text-slate-400 font-bold block leading-none mb-0.5 sm:mb-1">
              Contact
            </span>
            <span className="text-xs sm:text-xs font-bold text-slate-900 truncate block">
              {formData.fullName || "En attente"}
            </span>
          </div>
        </div>
      </div>
    </Card>
  );
}
