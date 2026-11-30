"use client";

import React from "react";
import { siteConfig } from "@/config/site";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { ContactForm } from "@/features/contact";
import {
  MessageCircle,
  Phone,
  Mail,
  MapPin,
  Clock,
  Building2,
} from "lucide-react";
import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";

export function Contact() {
  const directWhatsAppLink = buildWhatsAppUrl();

  return (
    <section
      id="contact"
      className="relative py-16 sm:py-24 lg:py-32 bg-slate-50/70 border-t border-slate-200/80 w-full max-w-full overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        <ScrollReveal direction="up" amount={0.15}>
          <SectionHeading
            kicker="Atelier & Devis Direct"
            title="Initiez Votre Projet"
            highlight="avec l'Atelier."
            description="Que vous ayez un cahier des charges précis ou besoin d'un conseil d'ingénierie papetière, notre équipe technique vous répond sous 24h ouvrées."
            className="mb-8 sm:mb-12 lg:mb-16"
          />
        </ScrollReveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-10 items-start">
          {/* =========================================================================
              PRIMARY COLUMN: Editorial Interactive Quotation Configurator (Order 1 on mobile)
             ========================================================================= */}
          <div className="order-1 lg:order-2 lg:col-span-8">
            <ScrollReveal direction="right" amount={0.15}>
              <ContactForm />
            </ScrollReveal>
          </div>

          {/* =========================================================================
              SIDEBAR COLUMN: Direct Atelier Coordinates & Fast Pathways (Sticky on Desktop)
             ========================================================================= */}
          <div className="order-2 lg:order-1 lg:col-span-4 lg:sticky lg:top-28">
            <ScrollReveal direction="left" amount={0.15} className="flex flex-col space-y-5 sm:space-y-6">
              {/* Priority Direct WhatsApp Card */}
              <Card className="p-5 sm:p-7 rounded-2xl sm:rounded-3xl bg-white/90 backdrop-blur-xl border border-slate-200/90 shadow-[0_12px_36px_-6px_rgba(15,23,42,0.06),inset_0_1px_1px_white] relative overflow-hidden">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[11px] uppercase tracking-wider text-slate-500 font-bold">
                    Canal Prioritaire
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-[#D41A78] bg-[#D41A78]/10 px-2.5 py-0.5 rounded-full border border-[#D41A78]/20">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#D41A78] animate-pulse" />
                    Réponse &lt; 2h
                  </span>
                </div>

                <h3 className="font-display text-lg sm:text-2xl font-extrabold text-slate-900 mb-2">
                  WhatsApp Business Direct
                </h3>

                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-4 sm:mb-5">
                  Échangez directement avec notre responsable d&apos;atelier pour vos questions techniques, l&apos;envoi de maquettes ou un chiffrage express.
                </p>

                <motion.a
                  href={directWhatsAppLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.99 }}
                  className="inline-flex items-center justify-center gap-2 w-full py-3 sm:py-3.5 px-4 rounded-xl sm:rounded-2xl bg-gradient-to-r from-[#2DB8D3] via-[#D41A78] to-[#F3C215] text-white font-bold text-xs sm:text-sm shadow-md hover:shadow-lg transition-all"
                >
                  <MessageCircle className="w-4 h-4 text-white shrink-0" />
                  <span className="truncate">Ouvrir WhatsApp ({siteConfig.phoneDisplay})</span>
                </motion.a>
              </Card>

              {/* Atelier Coordinates & Physical Locations Card */}
              <Card className="p-5 sm:p-7 rounded-2xl sm:rounded-3xl bg-white/80 backdrop-blur-xl border border-slate-200/80 shadow-[0_8px_30px_rgb(0,0,0,0.03),inset_0_1px_1px_white] flex flex-col space-y-4">
                <span className="text-[11px] uppercase tracking-wider text-slate-500 font-bold block">
                  Coordonnées &amp; Adresses Officielles
                </span>

                {/* Direct Phone */}
                <div className="flex items-start gap-3 pt-1">
                  <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-slate-100 border border-slate-200/80 flex items-center justify-center shrink-0 mt-0.5">
                    <Phone className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-slate-700" />
                  </div>
                  <div>
                    <span className="text-[10px] uppercase tracking-wider text-slate-400 font-bold block">
                      Téléphone Atelier
                    </span>
                    <a
                      href={`tel:${siteConfig.phoneRaw}`}
                      className="text-xs sm:text-base text-slate-900 hover:text-[#D41A78] font-bold transition-colors block"
                    >
                      {siteConfig.phoneDisplay}
                    </a>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-start gap-3 pt-3 border-t border-slate-100">
                  <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-slate-100 border border-slate-200/80 flex items-center justify-center shrink-0 mt-0.5">
                    <Mail className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-slate-700" />
                  </div>
                  <div className="min-w-0">
                    <span className="text-[10px] uppercase tracking-wider text-slate-400 font-bold block">
                      Fichiers Prépresse &amp; Devis
                    </span>
                    <a
                      href={`mailto:${siteConfig.email}`}
                      className="text-xs sm:text-sm text-slate-900 hover:text-[#D41A78] font-semibold transition-colors block truncate"
                    >
                      {siteConfig.email}
                    </a>
                  </div>
                </div>

                {/* Production Facility */}
                <div className="flex items-start gap-3 pt-3 border-t border-slate-100">
                  <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-slate-100 border border-slate-200/80 flex items-center justify-center shrink-0 mt-0.5">
                    <MapPin className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-slate-700" />
                  </div>
                  <div>
                    <span className="text-[10px] uppercase tracking-wider text-slate-400 font-bold block">
                      {siteConfig.locations.production.label}
                    </span>
                    <span className="text-xs sm:text-sm text-slate-800 font-medium block">
                      {siteConfig.locations.production.address}
                    </span>
                    <span className="text-[11px] text-slate-500">
                      {siteConfig.locations.production.city}
                    </span>
                  </div>
                </div>

                {/* Commercial Office */}
                <div className="flex items-start gap-3 pt-3 border-t border-slate-100">
                  <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-slate-100 border border-slate-200/80 flex items-center justify-center shrink-0 mt-0.5">
                    <Building2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-slate-700" />
                  </div>
                  <div>
                    <span className="text-[10px] uppercase tracking-wider text-slate-400 font-bold block">
                      {siteConfig.locations.commercial.label}
                    </span>
                    <span className="text-xs sm:text-sm text-slate-800 font-medium block">
                      {siteConfig.locations.commercial.address}
                    </span>
                    <span className="text-[11px] text-slate-500">
                      {siteConfig.locations.commercial.city}
                    </span>
                  </div>
                </div>

                {/* Working Hours */}
                <div className="flex items-start gap-3 pt-3 border-t border-slate-100">
                  <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-slate-100 border border-slate-200/80 flex items-center justify-center shrink-0 mt-0.5">
                    <Clock className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-slate-700" />
                  </div>
                  <div>
                    <span className="text-[10px] uppercase tracking-wider text-slate-400 font-bold block">
                      Horaires d&apos;Atelier
                    </span>
                    <span className="text-xs text-slate-700 block font-medium">
                      {siteConfig.hours}
                    </span>
                  </div>
                </div>
              </Card>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;

