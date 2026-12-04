"use client";

import React from "react";
import Image from "next/image";
import { ServiceItem } from "@/types";
import { servicesData } from "@/config/services";
import { buildItemWhatsAppUrl } from "@/lib/whatsapp";
import {
  ArrowUpRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Clock,
  Layers,
  MessageCircle,
  Sparkles,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";

export interface ServiceDetailDialogProps {
  service: ServiceItem | null;
  onClose: () => void;
  onSelectService?: (service: ServiceItem) => void;
}

export function ServiceDetailDialog({
  service,
  onClose,
  onSelectService,
}: ServiceDetailDialogProps) {
  const currentIndex = service
    ? servicesData.findIndex((s) => s.id === service.id)
    : -1;

  const handleNavigate = (direction: -1 | 1) => {
    if (currentIndex === -1 || !onSelectService) return;
    const nextIndex =
      (currentIndex + direction + servicesData.length) % servicesData.length;
    onSelectService(servicesData[nextIndex]);
  };

  return (
    <Dialog open={Boolean(service)} onOpenChange={(open) => !open && onClose()}>
      {service && (
        <DialogContent
          data-lenis-prevent
          className={cn(
            "max-w-4xl w-[calc(100vw-1.5rem)] sm:w-full bg-white border border-slate-200/90 shadow-2xl rounded-2xl sm:rounded-3xl p-0 max-h-[92vh] overflow-y-auto lg:overflow-hidden",
            "[&>button]:w-10 [&>button]:h-10 [&>button]:rounded-full [&>button]:bg-white/95 lg:[&>button]:bg-slate-100 [&>button]:hover:bg-slate-200 [&>button]:text-slate-800 [&>button]:shadow-md lg:[&>button]:shadow-none [&>button]:flex [&>button]:items-center [&>button]:justify-center [&>button]:opacity-100 [&>button]:right-3.5 [&>button]:top-3.5 [&>button]:z-30 [&>button]:focus-visible:ring-2 [&>button]:focus-visible:ring-[#D41A78]"
          )}
        >
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* ===============================================================
                LEFT PANE: Editorial Visual Showcase + Domain Stepper
               =============================================================== */}
            <div className="lg:col-span-5 relative min-h-[220px] sm:min-h-[260px] lg:min-h-[540px] bg-slate-900 overflow-hidden">
              <Image
                src={service.image}
                alt={service.title}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 380px"
                className="object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/95 via-slate-950/35 to-slate-950/20" />

              {/* Top Badge */}
              <div className="absolute top-4 left-4 right-16 flex items-center gap-2">
                <Badge className="bg-white/95 text-slate-900 hover:bg-white border-0 font-bold text-[11px] px-3 py-1 shadow-sm">
                  Discipline {service.number} / 06
                </Badge>
              </div>

              {/* Bottom Editorial Stamp & Prev/Next Controls */}
              <div className="absolute bottom-4 left-4 right-4 sm:bottom-6 sm:left-6 sm:right-6 space-y-3">
                <div className="flex items-end justify-between gap-3">
                  <div>
                    <span className="font-display text-5xl sm:text-6xl font-black text-white/25 leading-none tracking-tighter block select-none">
                      {service.number}
                    </span>
                    {service.accentText && (
                      <span className="mt-1.5 inline-block px-3 py-1 rounded-full bg-white/15 backdrop-blur-md border border-white/25 text-white text-xs font-semibold">
                        {service.accentText}
                      </span>
                    )}
                  </div>

                  {onSelectService && (
                    <div className="flex items-center gap-1.5 shrink-0">
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        onClick={() => handleNavigate(-1)}
                        aria-label="Domaine précédent"
                        className="w-10 h-10 rounded-full bg-white/15 hover:bg-white/25 text-white border border-white/20 backdrop-blur-md focus-visible:ring-2 focus-visible:ring-white"
                      >
                        <ChevronLeft className="w-4 h-4" />
                      </Button>
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        onClick={() => handleNavigate(1)}
                        aria-label="Domaine suivant"
                        className="w-10 h-10 rounded-full bg-white/15 hover:bg-white/25 text-white border border-white/20 backdrop-blur-md focus-visible:ring-2 focus-visible:ring-white"
                      >
                        <ChevronRight className="w-4 h-4" />
                      </Button>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* ===============================================================
                RIGHT PANE: Structured Technical Spec Sheet
               =============================================================== */}
            <div className="lg:col-span-7 p-5 sm:p-8 flex flex-col justify-between lg:max-h-[92vh] lg:overflow-y-auto">
              <div className="space-y-5">
                <DialogHeader className="text-left space-y-2 pr-8">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-[#D41A78]" aria-hidden="true" />
                    <span className="text-[11px] uppercase tracking-[0.16em] font-bold text-[#D41A78]">
                      {service.kicker}
                    </span>
                  </div>
                  <DialogTitle className="font-display text-2xl sm:text-3xl font-extrabold text-slate-950 leading-tight tracking-tight text-left">
                    {service.title}
                  </DialogTitle>
                  <DialogDescription className="text-sm text-slate-600 leading-relaxed text-left pt-1">
                    {service.description}
                  </DialogDescription>
                </DialogHeader>

                <Separator className="bg-slate-100" />

                {/* Technical Specs Matrix */}
                <div>
                  <p className="text-[11px] uppercase tracking-[0.15em] font-bold text-slate-500 mb-3">
                    Spécifications Atelier
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    <div className="p-3.5 rounded-xl bg-slate-50/80 border border-slate-200/70">
                      <div className="flex items-center gap-1.5 mb-1">
                        <Layers className="w-3.5 h-3.5 text-[#2DB8D3] shrink-0" aria-hidden="true" />
                        <span className="text-[10px] uppercase tracking-wider font-bold text-slate-500">
                          Supports &amp; Grammages
                        </span>
                      </div>
                      <span className="text-xs font-semibold text-slate-900 leading-snug block">
                        {service.specs.paperWeights}
                      </span>
                    </div>

                    <div className="p-3.5 rounded-xl bg-slate-50/80 border border-slate-200/70">
                      <div className="flex items-center gap-1.5 mb-1">
                        <Sparkles className="w-3.5 h-3.5 text-[#D41A78] shrink-0" aria-hidden="true" />
                        <span className="text-[10px] uppercase tracking-wider font-bold text-slate-500">
                          Finitions d&apos;Art
                        </span>
                      </div>
                      <span className="text-xs font-semibold text-slate-900 leading-snug block">
                        {service.specs.finishes}
                      </span>
                    </div>

                    <div className="p-3.5 rounded-xl bg-slate-50/80 border border-slate-200/70">
                      <div className="flex items-center gap-1.5 mb-1">
                        <Clock className="w-3.5 h-3.5 text-[#9A6F00] shrink-0" aria-hidden="true" />
                        <span className="text-[10px] uppercase tracking-wider font-bold text-slate-500">
                          Délais Atelier
                        </span>
                      </div>
                      <span className="text-xs font-semibold text-slate-900 leading-snug block">
                        {service.specs.turnaround}
                      </span>
                    </div>

                    <div className="p-3.5 rounded-xl bg-slate-50/80 border border-slate-200/70">
                      <div className="flex items-center gap-1.5 mb-1">
                        <Check className="w-3.5 h-3.5 text-[#2DB8D3] shrink-0" aria-hidden="true" />
                        <span className="text-[10px] uppercase tracking-wider font-bold text-slate-500">
                          Quantité Minimale
                        </span>
                      </div>
                      <span className="text-xs font-semibold text-slate-900 leading-snug block">
                        {service.specs.minimums || "Sur-mesure dès 50 ex"}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Deliverables */}
                <div>
                  <p className="text-[11px] uppercase tracking-[0.15em] font-bold text-slate-500 mb-2.5">
                    Applications &amp; Formats Fabriqués
                  </p>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {service.deliverables.map((item, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2.5 p-2.5 rounded-xl bg-white border border-slate-200/70"
                      >
                        <span className="mt-0.5 w-4 h-4 rounded-full bg-[#2DB8D3]/15 text-[#0E7D94] flex items-center justify-center shrink-0">
                          <Check className="w-2.5 h-2.5 stroke-[3]" aria-hidden="true" />
                        </span>
                        <span className="text-xs font-medium text-slate-700 leading-snug">
                          {item}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Footer CTAs */}
              <div className="pt-6 mt-6 border-t border-slate-100 flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
                <a
                  href="#contact"
                  onClick={onClose}
                  className={cn(
                    buttonVariants({ variant: "default" }),
                    "flex-1 p-5 h-11 px-5 rounded-full bg-slate-900 hover:bg-[#D41A78] text-white font-bold text-xs transition-colors shadow-sm gap-2 focus-visible:ring-2 focus-visible:ring-[#D41A78]"
                  )}
                >
                  <span>Demander un Devis</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>

                <a
                  href={buildItemWhatsAppUrl(service.title, service.kicker)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(
                    buttonVariants({ variant: "outline" }),
                    "flex-1 h-11 px-5 rounded-full p-5 bg-white hover:bg-slate-50 border-slate-200 text-slate-800 hover:text-[#2DB8D3] font-bold text-xs shadow-sm gap-2 focus-visible:ring-2 focus-visible:ring-[#2DB8D3]"
                  )}
                >
                  <MessageCircle className="w-4 h-4 text-[#2DB8D3]" aria-hidden="true" />
                  <span>WhatsApp Atelier</span>
                </a>
              </div>
            </div>
          </div>
        </DialogContent>
      )}
    </Dialog>
  );
}
