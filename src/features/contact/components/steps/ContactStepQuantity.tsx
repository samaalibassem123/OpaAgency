"use client";

import React from "react";
import { QUANTITY_OPTIONS } from "../../server/queries";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";

interface ContactStepQuantityProps {
  selectedQuantity: string;
  onSelect: (qty: string) => void;
  error?: string;
}

export function ContactStepQuantity({ selectedQuantity, onSelect, error }: ContactStepQuantityProps) {
  return (
    <div className="space-y-1.5 sm:space-y-2">
      <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-0.5">
        <label className={cn("text-[13px] sm:text-xs uppercase tracking-wider font-bold", error ? "text-red-600" : "text-slate-900")}>
          2. Volume Estimé
        </label>
        <span className="text-[10px] sm:text-[11px] text-slate-500">Tirage souhaité</span>
      </div>

      <Select value={selectedQuantity} onValueChange={onSelect}>
        <SelectTrigger
          aria-invalid={Boolean(error)}
          className={cn(
            "w-full h-11 sm:h-12 px-4 rounded-xl text-slate-900 text-xs sm:text-sm font-medium transition-all",
            error
              ? "bg-red-50/60 border-red-500 focus:ring-2 focus:ring-red-500/20 focus:border-red-600"
              : "bg-slate-50/70 border-slate-200 hover:bg-slate-50 hover:border-slate-300 focus:ring-2 focus:ring-slate-900/10 focus:border-slate-900"
          )}
        >
          <SelectValue placeholder="Sélectionnez un volume..." />
        </SelectTrigger>
        <SelectContent className="bg-white/95 backdrop-blur-md border-slate-200 shadow-xl rounded-xl p-1 z-50 max-h-72">
          {QUANTITY_OPTIONS.map((qty) => (
            <SelectItem
              key={qty}
              value={qty}
              className="hover:bg-slate-100 hover:text-slate-950 py-4 cursor-pointer rounded-lg text-slate-800 focus:bg-slate-100 focus:text-slate-950 font-medium my-0.5"
            >
              <span className="font-semibold text-xs sm:text-sm">{qty}</span>
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      {error && <p className="text-[11px] font-medium text-red-600">{error}</p>}
    </div>
  );
}
