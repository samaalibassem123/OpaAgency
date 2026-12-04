"use client";

import React, { useState } from "react";
import Image from "next/image";
import { servicesData } from "@/config/services";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { buildItemWhatsAppUrl } from "@/lib/whatsapp";
import { ServiceItem } from "@/types";
import {
  ArrowUpRight,
  Check,
  Clock,
  Layers,
  Sparkles,
  MessageCircle,
  SlidersHorizontal,
  LayoutGrid,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";

import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import { ServiceDetailDialog } from "./ServiceDetailDialog";

// CMYK accent tokens per domain index
const DOMAIN_ACCENTS = [
  { bar: "bg-[#D41A78]", text: "text-[#D41A78]", pill: "bg-[#D41A78]/10 text-[#D41A78]" },
  { bar: "bg-[#F3C215]", text: "text-[#9A6F00]", pill: "bg-[#F3C215]/15 text-[#9A6F00]" },
  { bar: "bg-[#2DB8D3]", text: "text-[#0E7D94]", pill: "bg-[#2DB8D3]/10 text-[#0E7D94]" },
  { bar: "bg-[#D41A78]", text: "text-[#D41A78]", pill: "bg-[#D41A78]/10 text-[#D41A78]" },
  { bar: "bg-[#2DB8D3]", text: "text-[#0E7D94]", pill: "bg-[#2DB8D3]/10 text-[#0E7D94]" },
  { bar: "bg-[#F3C215]", text: "text-[#9A6F00]", pill: "bg-[#F3C215]/15 text-[#9A6F00]" },
];

// Asymmetric editorial magazine rhythm (7/5, 5/7, 7/5 on desktop)
const BENTO_SPANS = [
  "lg:col-span-7",
  "lg:col-span-5",
  "lg:col-span-5",
  "lg:col-span-7",
  "lg:col-span-7",
  "lg:col-span-5",
];

export function Services() {
  const [activeTab, setActiveTab] = useState<string>("all");
  const [activeModalService, setActiveModalService] = useState<ServiceItem | null>(null);
  const shouldReduceMotion = useReducedMotion();

  const selectedService = servicesData.find((s) => s.id === activeTab);

  return (
    <section
      id="services"
      className="relative py-20 sm:py-28 bg-slate-50/40 border-t border-slate-200/80 w-full max-w-full overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12">
        {/* Section Heading */}
        <ScrollReveal direction="up" amount={0.15}>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-12">
            <SectionHeading
              kicker="Savoir-Faire & Ateliers • 01 — 06"
              title="Six Domaines de Fabrication"
              highlight="Haute Fidélité."
              description="De la boîte rigide montée à la main aux tirages offset de grand volume, nous maîtrisons l'intégralité de la chaîne graphique dans nos ateliers à Tunis et Ariana."
            />

            <div className="hidden lg:flex items-center gap-2 px-4 py-2.5 rounded-full bg-white border border-slate-200/90 text-xs font-semibold text-slate-700 shrink-0 shadow-sm">
              <span className="w-2 h-2 rounded-full bg-[#2DB8D3]" aria-hidden="true" />
              <span className="w-2 h-2 rounded-full bg-[#D41A78]" aria-hidden="true" />
              <span className="w-2 h-2 rounded-full bg-[#F3C215]" aria-hidden="true" />
              <span className="ml-1 text-slate-900 font-bold">Manufacture Intégrée</span>
            </div>
          </div>
        </ScrollReveal>

        {/* Editorial Domain Navigation Filter */}
        <ScrollReveal direction="up" delay={0.08} amount={0.15}>
          <div className="relative mb-8 sm:mb-10 -mx-4 sm:mx-0 px-4 sm:px-0">
            <div className="overflow-x-auto no-scrollbar scroll-smooth pb-1">
              <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
                <TabsList className="h-auto p-1.5 rounded-full bg-white border border-slate-200/90 inline-flex items-center gap-1.5 shadow-sm min-w-max">
                  <TabsTrigger
                    value="all"
                    className="rounded-full min-h-[44px] px-4 py-2 text-xs font-bold transition-all data-[state=active]:bg-slate-900 data-[state=active]:text-white data-[state=active]:shadow-sm flex items-center gap-1.5 shrink-0 focus-visible:ring-2 focus-visible:ring-[#D41A78]"
                  >
                    <LayoutGrid className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Tous les Domaines (06)</span>
                  </TabsTrigger>
                  {servicesData.map((s) => (
                    <TabsTrigger
                      key={s.id}
                      value={s.id}
                      className="rounded-full min-h-[44px] px-3.5 py-2 text-xs font-bold transition-all data-[state=active]:bg-slate-900 data-[state=active]:text-white data-[state=active]:shadow-sm shrink-0 whitespace-nowrap focus-visible:ring-2 focus-visible:ring-[#D41A78]"
                    >
                      <span className="opacity-60 mr-1">{s.number}</span>
                      <span>{s.title.split("&")[0].trim()}</span>
                    </TabsTrigger>
                  ))}
                </TabsList>
              </Tabs>
            </div>

            {/* Mobile Swipe Hint */}
            <div className="sm:hidden flex items-center justify-between mt-2.5 px-1 text-xs text-slate-500 font-medium">
              <span className="flex items-center gap-1.5">
                <SlidersHorizontal className="w-3.5 h-3.5 text-[#D41A78]" aria-hidden="true" />
                <span>
                  {activeTab === "all"
                    ? "Affichage : Grille Complète (06)"
                    : `Filtre : ${selectedService?.title.split("&")[0].trim()}`}
                </span>
              </span>
              <span className="text-[11px] uppercase tracking-wider text-slate-400">
                Glisser &rarr;
              </span>
            </div>
          </div>
        </ScrollReveal>

        {/* =========================================================================
            ANIMATED DOMAIN VIEWS
           ========================================================================= */}
        <AnimatePresence mode="wait">
          {activeTab === "all" ? (
            <motion.div
              key="grid-all"
              initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={shouldReduceMotion ? undefined : { opacity: 0, y: -10 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-5 sm:gap-6 lg:gap-7"
            >
              {servicesData.map((service, index) => {
                const accent = DOMAIN_ACCENTS[index % DOMAIN_ACCENTS.length];
                const bentoSpan = BENTO_SPANS[index % BENTO_SPANS.length];

                return (
                  <motion.div
                    key={service.id}
                    initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.1 }}
                    transition={{
                      duration: 0.45,
                      ease: [0.16, 1, 0.3, 1],
                      delay: shouldReduceMotion ? 0 : (index % 2) * 0.08,
                    }}
                    className={cn("h-full", bentoSpan)}
                  >
                    <Card className="group relative rounded-2xl sm:rounded-3xl overflow-hidden bg-white border border-slate-200/85 hover:border-slate-300 shadow-[0_6px_28px_-6px_rgba(15,23,42,0.06)] hover:shadow-[0_20px_48px_-12px_rgba(15,23,42,0.14)] transition-all duration-300 flex flex-col h-full">
                      {/* Top CMYK Hairline Accent */}
                      <div
                        className={cn(
                          "absolute top-0 left-0 right-0 h-[3px] z-20 opacity-0 group-hover:opacity-100 transition-opacity duration-300",
                          accent.bar
                        )}
                        aria-hidden="true"
                      />

                      {/* Full-bleed Clickable Photography Trigger */}
                      <button
                        type="button"
                        onClick={() => setActiveModalService(service)}
                        aria-label={`Consulter la fiche technique : ${service.title}`}
                        className="relative h-52 sm:h-60 w-full overflow-hidden bg-slate-100 shrink-0 block text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D41A78] focus-visible:ring-inset cursor-pointer"
                      >
                        <Image
                          src={service.image}
                          alt={service.title}
                          fill
                          priority={index < 2}
                          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 680px"
                          className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/20 to-transparent" />

                        {/* Editorial Index Stamp */}
                        <div className="absolute top-4 left-4">
                          <span className="font-display text-4xl sm:text-5xl font-black text-white/90 leading-none tracking-tighter drop-shadow-md select-none">
                            {service.number}
                          </span>
                        </div>

                        {/* Signature Finish Pill */}
                        {service.accentText && (
                          <div className="absolute bottom-3.5 left-4 right-14 flex items-center">
                            <Badge
                              variant="secondary"
                              className="bg-white/95 backdrop-blur-md text-slate-900 border-0 text-[11px] font-bold px-2.5 py-1 shadow-sm truncate"
                            >
                              {service.accentText}
                            </Badge>
                          </div>
                        )}

                        {/* Corner Inspect Indicator */}
                        <span
                          className="absolute bottom-3.5 right-4 w-8 h-8 rounded-full bg-white/15 backdrop-blur-md border border-white/25 text-white flex items-center justify-center opacity-80 group-hover:opacity-100 group-hover:bg-white group-hover:text-slate-900 transition-all duration-300"
                          aria-hidden="true"
                        >
                          <ArrowUpRight className="w-4 h-4" />
                        </span>
                      </button>

                      {/* Editorial Content */}
                      <CardContent className="flex flex-col flex-1 p-5 sm:p-6 pt-5">
                        <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                          <span
                            className={cn(
                              "text-[11px] uppercase tracking-[0.14em] font-bold",
                              accent.text
                            )}
                          >
                            {service.kicker}
                          </span>
                          <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-slate-500">
                            <Clock className="w-3 h-3 shrink-0" aria-hidden="true" />
                            <span>{service.specs.turnaround.split("selon")[0].trim()}</span>
                          </span>
                        </div>

                        <h3 className="font-display text-xl sm:text-2xl font-extrabold text-slate-900 leading-tight tracking-tight mb-2.5">
                          {service.title}
                        </h3>

                        <p className="text-sm text-slate-600 leading-relaxed line-clamp-2 flex-1">
                          {service.description}
                        </p>
                      </CardContent>

                      {/* Accessible Action Footer (44px+ Touch Targets) */}
                      <CardFooter className="px-5 sm:px-6 pb-5 sm:pb-6 pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
                        <Button
                          type="button"
                          variant="ghost"
                          onClick={() => setActiveModalService(service)}
                          className="h-11 px-3 -ml-3 rounded-xl text-xs font-bold text-slate-900 hover:text-[#D41A78] hover:bg-slate-50 gap-1.5 group/btn focus-visible:ring-2 focus-visible:ring-[#D41A78]"
                        >
                          <span>Voir la fiche</span>
                          <ArrowUpRight
                            className="w-4 h-4 opacity-60 group-hover/btn:opacity-100 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform duration-200"
                            aria-hidden="true"
                          />
                        </Button>

                        <a
                          href={buildItemWhatsAppUrl(service.title, service.kicker)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={cn(
                            buttonVariants({ variant: "default" }),
                            "h-11 px-4 rounded-full bg-slate-900 hover:bg-[#2DB8D3] text-white text-xs font-bold transition-colors duration-200 shadow-sm gap-1.5 focus-visible:ring-2 focus-visible:ring-[#2DB8D3]"
                          )}
                        >
                          <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Devis rapide</span>
                        </a>
                      </CardFooter>
                    </Card>
                  </motion.div>
                );
              })}
            </motion.div>
          ) : (
            /* =========================================================================
                VIEW 2: FOCUSED DOMAIN DEEP-DIVE (Interactive Immersive Spotlight)
               ========================================================================= */
            selectedService && (
              <motion.div
                key={`spotlight-${selectedService.id}`}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={shouldReduceMotion ? undefined : { opacity: 0, y: -12 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              >
                <Card className="rounded-3xl border border-slate-200/90 bg-white p-5 sm:p-8 lg:p-10 shadow-[0_12px_40px_rgb(0,0,0,0.06)]">
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-12 items-center">
                    {/* Visual Frame */}
                    <div className="lg:col-span-5 relative aspect-[4/3] rounded-2xl overflow-hidden shadow-md bg-slate-100">
                      <Image
                        src={selectedService.image}
                        alt={selectedService.title}
                        fill
                        priority
                        sizes="(max-width: 1024px) 100vw, 500px"
                        className="object-cover object-center"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent" />

                      <div className="absolute top-4 left-4">
                        <Badge className="bg-white/95 text-slate-900 font-bold px-3 py-1 text-xs border-slate-200 shadow-sm">
                          Discipline {selectedService.number}
                        </Badge>
                      </div>

                      {selectedService.accentText && (
                        <div className="absolute bottom-4 left-4 right-4">
                          <span className="px-3 py-1.5 rounded-full bg-slate-900/90 text-white font-semibold text-xs border border-white/20 backdrop-blur-md block text-center">
                            {selectedService.accentText}
                          </span>
                        </div>
                      )}
                    </div>

                    {/* Technical Narrative & Specs */}
                    <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
                      <div>
                        <span className="text-xs uppercase tracking-widest text-[#D41A78] font-bold block mb-1.5">
                          {selectedService.kicker}
                        </span>
                        <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-950 tracking-tight leading-snug mb-3">
                          {selectedService.title}
                        </h3>
                        <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                          {selectedService.description}
                        </p>
                      </div>

                      {/* Technical Matrix */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-3 border-t border-slate-100">
                        <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80">
                          <div className="flex items-center gap-1.5 text-slate-500 text-xs mb-1 font-bold">
                            <Layers className="w-3.5 h-3.5 text-[#2DB8D3]" aria-hidden="true" />
                            <span>Supports &amp; Grammages</span>
                          </div>
                          <span className="text-xs font-semibold text-slate-900 block">
                            {selectedService.specs.paperWeights}
                          </span>
                        </div>

                        <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80">
                          <div className="flex items-center gap-1.5 text-slate-500 text-xs mb-1 font-bold">
                            <Sparkles className="w-3.5 h-3.5 text-[#D41A78]" aria-hidden="true" />
                            <span>Finitions d&apos;Art</span>
                          </div>
                          <span className="text-xs font-semibold text-slate-900 block">
                            {selectedService.specs.finishes}
                          </span>
                        </div>

                        <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80">
                          <div className="flex items-center gap-1.5 text-slate-500 text-xs mb-1 font-bold">
                            <Clock className="w-3.5 h-3.5 text-[#9A6F00]" aria-hidden="true" />
                            <span>Délais Atelier</span>
                          </div>
                          <span className="text-xs font-semibold text-slate-900 block">
                            {selectedService.specs.turnaround}
                          </span>
                        </div>

                        <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80">
                          <div className="flex items-center gap-1.5 text-slate-500 text-xs mb-1 font-bold">
                            <Check className="w-3.5 h-3.5 text-[#2DB8D3]" aria-hidden="true" />
                            <span>Quantité Minimale</span>
                          </div>
                          <span className="text-xs font-semibold text-slate-900 block">
                            {selectedService.specs.minimums || "Sur-mesure dès 50 ex"}
                          </span>
                        </div>
                      </div>

                      {/* Actions */}
                      <div className="pt-2 flex flex-wrap items-center gap-3">
                        <a
                          href="#contact"
                          className={cn(
                            buttonVariants({ variant: "default" }),
                            "h-11 px-6 rounded-full bg-slate-900 hover:bg-[#D41A78] text-white font-bold text-xs shadow-md transition-colors gap-2"
                          )}
                        >
                          <span>Demander un Devis</span>
                          <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                        </a>

                        <a
                          href={buildItemWhatsAppUrl(selectedService.title, selectedService.kicker)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={cn(
                            buttonVariants({ variant: "outline" }),
                            "h-11 px-5 rounded-full bg-white hover:bg-slate-50 border-slate-300 text-slate-800 hover:text-[#2DB8D3] font-bold text-xs shadow-sm gap-2"
                          )}
                        >
                          <MessageCircle className="w-4 h-4 text-[#2DB8D3]" aria-hidden="true" />
                          <span>WhatsApp Atelier</span>
                        </a>

                        <Button
                          type="button"
                          variant="ghost"
                          onClick={() => setActiveTab("all")}
                          className="h-11 px-4 rounded-full text-xs font-bold text-slate-600 hover:text-slate-950"
                        >
                          &larr; Tous les domaines
                        </Button>
                      </div>
                    </div>
                  </div>
                </Card>
              </motion.div>
            )
          )}
        </AnimatePresence>
      </div>

      {/* shadcn Dialog: Fiche Technique & Devis Spec Modal */}
      <ServiceDetailDialog
        service={activeModalService}
        onClose={() => setActiveModalService(null)}
        onSelectService={setActiveModalService}
      />
    </section>
  );
}

export default Services;
