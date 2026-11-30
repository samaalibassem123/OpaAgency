"use client";

import React from "react";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { User, Building, Phone, Mail } from "lucide-react";
import { ContactFieldErrors } from "../../types";

interface ContactStepContactInfoProps {
  fullName: string;
  company?: string;
  phone: string;
  email: string;
  errors?: ContactFieldErrors;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

const inputBaseClass =
  "rounded-xl text-base sm:text-sm text-slate-900 placeholder:text-slate-400 h-11 sm:h-12 transition-all px-3.5 sm:px-4";
const inputNormalClass =
  "bg-slate-50/60 border-slate-200 focus:bg-white focus:border-slate-900 focus:ring-1 focus:ring-slate-900";
const inputErrorClass =
  "bg-red-50/60 border-red-500 focus:bg-white focus:border-red-600 focus:ring-1 focus:ring-red-500";

export function ContactStepContactInfo({
  fullName,
  company,
  phone,
  email,
  errors,
  onChange,
}: ContactStepContactInfoProps) {
  return (
    <div className="space-y-4 ">
      <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-0.5">
        <label className="text-[13px] sm:text-xs uppercase tracking-wider text-slate-900 font-bold">
          3. Vos Coordonnées Directes
        </label>
        <span className="text-[10px] sm:text-[11px] text-slate-500">Pour l&apos;envoi officiel de l&apos;estimation atelier</span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div className="space-y-1.5">
          <label
            htmlFor="fullName"
            className={cn("text-xs font-semibold flex items-center gap-1.5", errors?.fullName ? "text-red-600" : "text-slate-800")}
          >
            <User className={cn("w-3.5 h-3.5 shrink-0", errors?.fullName ? "text-red-600" : "text-slate-500")} />
            <span>Nom &amp; Prénom <span className="text-[#D41A78]">*</span></span>
          </label>
          <Input
            type="text"
            id="fullName"
            name="fullName"
            required
            aria-invalid={Boolean(errors?.fullName)}
            placeholder="Ex : Sarah Trabelsi"
            value={fullName}
            onChange={onChange}
            className={cn(inputBaseClass, errors?.fullName ? inputErrorClass : inputNormalClass)}
          />
          {errors?.fullName && <p className="text-[11px] font-medium text-red-600">{errors.fullName}</p>}
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="company"
            className={cn("text-xs font-semibold flex items-center gap-1.5", errors?.company ? "text-red-600" : "text-slate-800")}
          >
            <Building className={cn("w-3.5 h-3.5 shrink-0", errors?.company ? "text-red-600" : "text-slate-500")} />
            <span>Société / Marque <span className="text-slate-400 font-normal">(optionnel)</span></span>
          </label>
          <Input
            type="text"
            id="company"
            name="company"
            aria-invalid={Boolean(errors?.company)}
            placeholder="Ex : Maison Céleste"
            value={company}
            onChange={onChange}
            className={cn(inputBaseClass, errors?.company ? inputErrorClass : inputNormalClass)}
          />
          {errors?.company && <p className="text-[11px] font-medium text-red-600">{errors.company}</p>}
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="phone"
            className={cn("text-xs font-semibold flex items-center gap-1.5", errors?.phone ? "text-red-600" : "text-slate-800")}
          >
            <Phone className={cn("w-3.5 h-3.5 shrink-0", errors?.phone ? "text-red-600" : "text-slate-500")} />
            <span>Téléphone / WhatsApp <span className="text-[#D41A78]">*</span></span>
          </label>
          <Input
            type="tel"
            id="phone"
            name="phone"
            required
            aria-invalid={Boolean(errors?.phone)}
            placeholder="+216 21 808 818"
            value={phone}
            onChange={onChange}
            className={cn(inputBaseClass, errors?.phone ? inputErrorClass : inputNormalClass)}
          />
          {errors?.phone && <p className="text-[11px] font-medium text-red-600">{errors.phone}</p>}
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="email"
            className={cn("text-xs font-semibold flex items-center gap-1.5", errors?.email ? "text-red-600" : "text-slate-800")}
          >
            <Mail className={cn("w-3.5 h-3.5 shrink-0", errors?.email ? "text-red-600" : "text-slate-500")} />
            <span>Adresse Email Pro <span className="text-[#D41A78]">*</span></span>
          </label>
          <Input
            type="email"
            id="email"
            name="email"
            required
            aria-invalid={Boolean(errors?.email)}
            placeholder="contact@entreprise.com"
            value={email}
            onChange={onChange}
            className={cn(inputBaseClass, errors?.email ? inputErrorClass : inputNormalClass)}
          />
          {errors?.email && <p className="text-[11px] font-medium text-red-600">{errors.email}</p>}
        </div>
      </div>
    </div>
  );
}
