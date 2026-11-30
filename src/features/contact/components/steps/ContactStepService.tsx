"use client";

import React from "react";
import { SERVICE_OPTIONS } from "../../server/queries";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";

interface ContactStepServiceProps {
  selectedService: string;
  onSelect: (serviceId: string) => void;
}

export function ContactStepService({ selectedService, onSelect }: ContactStepServiceProps) {
  return (
    <div className="space-y-1.5 sm:space-y-2">
      <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-0.5">
        <label className="text-[13px] sm:text-xs uppercase tracking-wider text-slate-900 font-bold">
          1. Domaine de Fabrication
        </label>
        <span className="text-[10px] sm:text-[11px] text-slate-500">Discipline atelier</span>
      </div>

      <Select value={selectedService} onValueChange={onSelect}>
        <SelectTrigger className="w-full h-11 sm:h-12 px-3.5 sm:px-4 rounded-xl bg-slate-50/70 border-slate-200 text-slate-900 text-xs sm:text-sm font-medium hover:bg-slate-50 hover:border-slate-300 focus:ring-2 focus:ring-slate-900/10 focus:border-slate-900 transition-all">
          <SelectValue placeholder="Sélectionnez un domaine..." />
        </SelectTrigger>
        <SelectContent className="bg-white/95 backdrop-blur-md border-slate-200 shadow-xl rounded-xl p-1 z-50 max-h-72">
          {SERVICE_OPTIONS.map((srv) => (
            <SelectItem
              key={srv.id}
              value={srv.id}
              className="py-2.5 px-3 cursor-pointer rounded-lg text-slate-800 focus:bg-slate-100 focus:text-slate-950 font-medium my-0.5"
            >
              <div className="flex items-center justify-between w-full gap-2 min-w-0">
                <span className="font-semibold text-xs sm:text-sm truncate">{srv.id}</span>
                <Badge
                  variant="outline"
                  className="text-[9px] sm:text-[10px] uppercase font-bold tracking-wider px-1.5 sm:px-2 py-0.5 bg-slate-100 text-slate-600 border-slate-200 shrink-0"
                >
                  {srv.tag}
                </Badge>
              </div>
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}
