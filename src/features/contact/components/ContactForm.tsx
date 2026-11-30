"use client";

import React, { useState } from "react";
import { ContactFormData } from "../types";
import { submitContactAction } from "../server/actions";
import {
  Send,
  Loader2,
  CheckCircle2,
  AlertCircle,
  ShieldCheck,
  ArrowRight,
  Sparkles,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";

import { ContactStepService } from "./steps/ContactStepService";
import { ContactStepQuantity } from "./steps/ContactStepQuantity";
import { ContactStepContactInfo } from "./steps/ContactStepContactInfo";
import { ContactStepDetails } from "./steps/ContactStepDetails";
import { ContactSummary } from "./ContactSummary";

export interface ContactFormProps {
  className?: string;
  onSuccess?: (data: ContactFormData) => void;
}

export function ContactForm({ className, onSuccess }: ContactFormProps) {
  const [formData, setFormData] = useState<ContactFormData>({
    fullName: "",
    company: "",
    phone: "",
    email: "",
    serviceType: "Packaging & Boîtes Rigides",
    quantity: "500 - 1 000 ex",
    paperFinishPreference: "Dorure à chaud & Pelliculage mat",
    projectDetails: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSelectService = (serviceId: string) => {
    setFormData((prev) => ({ ...prev, serviceType: serviceId }));
  };

  const handleSelectQuantity = (qty: string) => {
    setFormData((prev) => ({ ...prev, quantity: qty }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);
    setSubmitted(false);

    try {
      const res = await submitContactAction(formData);
      if (res.success) {
        setSubmitted(true);
        onSuccess?.(formData);
      } else {
        setError(res.error || "Une erreur est survenue lors de l'envoi.");
      }
    } catch (err) {
      console.error("Contact action error:", err);
      setError("Impossible de soumettre votre demande. Veuillez réessayer.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Card
      className={cn(
        "rounded-2xl sm:rounded-3xl bg-white border border-slate-200/90 shadow-[0_20px_60px_-15px_rgba(15,23,42,0.07),inset_0_1px_1px_white] overflow-hidden",
        className
      )}
    >
      {/* Form Header using shadcn CardHeader */}
      <CardHeader className="p-5 sm:p-8 border-b border-slate-100 bg-slate-50/50">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 mb-2">
          <Badge variant="outline" className="text-[11px] sm:text-xs font-bold uppercase tracking-wider text-[#D41A78] bg-[#D41A78]/10 border-[#D41A78]/20 w-fit px-2.5 py-0.5">
            Configurateur Atelier
          </Badge>
          <span className="text-[11px] sm:text-xs font-semibold text-slate-500">
            Chiffrage Gratuit &bull; Sans engagement
          </span>
        </div>
        <CardTitle className="font-display text-xl sm:text-2xl lg:text-3xl font-extrabold text-slate-900 tracking-tight">
          Précisez Vos Exigences de Fabrication
        </CardTitle>
        <CardDescription className="text-xs sm:text-sm text-slate-600 mt-1 sm:mt-1.5 leading-relaxed">
          Sélectionnez vos critères de tirage pour recevoir une estimation d&apos;artisan personnalisée sous 24h ouvrées.
        </CardDescription>
      </CardHeader>

      <CardContent className="p-4 sm:p-7 lg:p-8">
        <form onSubmit={handleSubmit} className="space-y-6 sm:space-y-7">
          {/* Steps 1 & 2: Discipline & Quantity Selectors */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
            <ContactStepService
              selectedService={formData.serviceType}
              onSelect={handleSelectService}
            />
            <ContactStepQuantity
              selectedQuantity={formData.quantity}
              onSelect={handleSelectQuantity}
            />
          </div>

          <Separator className="bg-slate-100" />

          {/* Step 3: Contact Coordinates */}
          <ContactStepContactInfo
            fullName={formData.fullName}
            company={formData.company}
            phone={formData.phone}
            email={formData.email}
            onChange={handleChange}
          />

          <Separator className="bg-slate-100" />

          {/* Step 4: Finishes Preference & Project Details */}
          <ContactStepDetails
            paperFinishPreference={formData.paperFinishPreference}
            projectDetails={formData.projectDetails}
            onChange={handleChange}
          />

          <Separator className="bg-slate-100" />

          {/* Live Selection Summary using shadcn Card */}
          <ContactSummary formData={formData} />

          {/* Submission Action Button using shadcn Button */}
          <div className="pt-1">
            <Button
              type="submit"
              size="lg"
              disabled={isSubmitting}
              className="w-full rounded-xl sm:rounded-2xl bg-gradient-to-r from-[#2DB8D3] via-[#D41A78] to-[#F3C215] text-white font-bold text-xs sm:text-sm shadow-md hover:shadow-lg h-12 sm:h-14 transition-all hover:scale-[1.008] disabled:opacity-70 disabled:pointer-events-none"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  <span>Enregistrement en cours...</span>
                </>
              ) : (
                <>
                  <Send className="w-4 h-4 mr-2" />
                  <span>Envoyer ma Demande de Devis</span>
                  <ArrowRight className="w-4 h-4 ml-1.5 opacity-80" />
                </>
              )}
            </Button>
          </div>

          {/* Error & Confirmation messages */}
          <AnimatePresence>
            {error && (
              <motion.div
                initial={{ opacity: 0, y: 8, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -8, scale: 0.98 }}
                className="p-3.5 sm:p-4 rounded-xl sm:rounded-2xl bg-rose-50 border border-rose-200 text-xs sm:text-sm text-rose-950 flex items-start gap-3"
              >
                <AlertCircle className="w-4 h-4 sm:w-5 sm:h-5 shrink-0 text-rose-600 mt-0.5" />
                <div className="space-y-0.5 sm:space-y-1">
                  <span className="font-bold block">Erreur de validation</span>
                  <span className="text-[11px] sm:text-xs text-rose-800 block">{error}</span>
                </div>
              </motion.div>
            )}

            {submitted && (
              <motion.div
                initial={{ opacity: 0, y: 8, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -8, scale: 0.98 }}
                className="p-3.5 sm:p-4 rounded-xl sm:rounded-2xl bg-emerald-50 border border-emerald-200 text-xs sm:text-sm text-emerald-950 flex items-start gap-3"
              >
                <CheckCircle2 className="w-4 h-4 sm:w-5 sm:h-5 shrink-0 text-emerald-600 mt-0.5" />
                <div className="space-y-0.5 sm:space-y-1">
                  <span className="font-bold block">Demande enregistrée avec succès !</span>
                  <span className="text-[11px] sm:text-xs text-emerald-800 block">
                    Votre cahier des charges a bien été transmis à notre atelier. Notre équipe vous répondra sous 24h ouvrées.
                  </span>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Responsive Reassurance Strip */}
          <div className="flex  items-center justify-between flex-row sm:flex-col  w-full text-[11px] ">
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
              Confidentialité garantie
            </span>
            <span className="hidden sm:inline text-slate-300">•</span>
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-blue-600 shrink-0" />
              Devis sous 24h ouvrées
            </span>
            <span className="hidden sm:inline text-slate-300">•</span>
            <span className="inline-flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-[#D41A78] shrink-0" />
              Support technique atelier
            </span>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}

export default ContactForm;
