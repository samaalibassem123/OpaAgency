"use client";

import React from "react";
import { Input } from "@/components/ui/input";
import { User, Building, Phone, Mail } from "lucide-react";

interface ContactStepContactInfoProps {
  fullName: string;
  company?: string;
  phone: string;
  email: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

export function ContactStepContactInfo({
  fullName,
  company,
  phone,
  email,
  onChange,
}: ContactStepContactInfoProps) {
  return (
    <div className="space-y-4 ">
      <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-0.5">
        <label className="text-[14px] sm:text-xs uppercase tracking-wider text-slate-900 font-bold">
          3. Vos Coordonnées Directes
        </label>
        <span className="text-[10px] sm:text-[11px] text-slate-500">Pour l&apos;envoi officiel de l&apos;estimation atelier</span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 ">
        <div className="space-y-1.5">
          <label htmlFor="fullName" className="text-xs font-semibold text-slate-800 flex items-center gap-1.5">
            <User className="w-3.5 h-3.5 text-slate-500 shrink-0" />
            <span>Nom &amp; Prénom <span className="text-[#D41A78]">*</span></span>
          </label>
          <Input
            type="text"
            id="fullName"
            name="fullName"
            required
            placeholder="Ex : Sarah Trabelsi"
            value={fullName}
            onChange={onChange}
            className="rounded-xl bg-slate-50/60 border-slate-200 focus:bg-white focus:border-slate-900 focus:ring-1 focus:ring-slate-900 text-base sm:text-sm text-slate-900 placeholder:text-slate-400 h-11 sm:h-12 transition-all px-3.5 sm:px-4"
          />
        </div>

        <div className="space-y-1.5">
          <label htmlFor="company" className="text-xs font-semibold text-slate-800 flex items-center gap-1.5">
            <Building className="w-3.5 h-3.5 text-slate-500 shrink-0" />
            <span>Société / Marque <span className="text-slate-400 font-normal">(optionnel)</span></span>
          </label>
          <Input
            type="text"
            id="company"
            name="company"
            placeholder="Ex : Maison Céleste"
            value={company}
            onChange={onChange}
            className="rounded-xl bg-slate-50/60 border-slate-200 focus:bg-white focus:border-slate-900 focus:ring-1 focus:ring-slate-900 text-base sm:text-sm text-slate-900 placeholder:text-slate-400 h-11 sm:h-12 transition-all px-3.5 sm:px-4"
          />
        </div>

        <div className="space-y-1.5">
          <label htmlFor="phone" className="text-xs font-semibold text-slate-800 flex items-center gap-1.5">
            <Phone className="w-3.5 h-3.5 text-slate-500 shrink-0" />
            <span>Téléphone / WhatsApp <span className="text-[#D41A78]">*</span></span>
          </label>
          <Input
            type="tel"
            id="phone"
            name="phone"
            required
            placeholder="+216 21 808 818"
            value={phone}
            onChange={onChange}
            className="rounded-xl bg-slate-50/60 border-slate-200 focus:bg-white focus:border-slate-900 focus:ring-1 focus:ring-slate-900 text-base sm:text-sm text-slate-900 placeholder:text-slate-400 h-11 sm:h-12 transition-all px-3.5 sm:px-4"
          />
        </div>

        <div className="space-y-1.5">
          <label htmlFor="email" className="text-xs font-semibold text-slate-800 flex items-center gap-1.5">
            <Mail className="w-3.5 h-3.5 text-slate-500 shrink-0" />
            <span>Adresse Email Pro <span className="text-[#D41A78]">*</span></span>
          </label>
          <Input
            type="email"
            id="email"
            name="email"
            required
            placeholder="contact@entreprise.com"
            value={email}
            onChange={onChange}
            className="rounded-xl bg-slate-50/60 border-slate-200 focus:bg-white focus:border-slate-900 focus:ring-1 focus:ring-slate-900 text-base sm:text-sm text-slate-900 placeholder:text-slate-400 h-11 sm:h-12 transition-all px-3.5 sm:px-4"
          />
        </div>
      </div>
    </div>
  );
}
