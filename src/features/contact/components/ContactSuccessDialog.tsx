"use client";

import React from "react";
import { CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";

export interface ContactSuccessDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title?: string;
  description?: React.ReactNode;
  actionLabel?: string;
}

export function ContactSuccessDialog({
  open,
  onOpenChange,
  title = "Demande Envoyée avec Succès !",
  description,
  actionLabel = "Parfait, merci",
}: ContactSuccessDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md rounded-3xl bg-white border border-slate-200/90 p-6 sm:p-8 text-center shadow-2xl">
        <DialogHeader className="items-center text-center space-y-4">
          <div className="mx-auto w-20 h-20 rounded-full bg-emerald-50 border border-emerald-200 flex items-center justify-center shadow-sm">
            <CheckCircle2 className="w-11 h-11 text-emerald-600" strokeWidth={1.75} />
          </div>
          <DialogTitle className="font-display text-2xl font-extrabold text-slate-900 tracking-tight text-center">
            {title}
          </DialogTitle>
          <DialogDescription className="text-sm text-slate-600 leading-relaxed text-center">
            {description ?? (
              <>
                Votre cahier des charges a bien été transmis à l&apos;atelier{" "}
                <span className="font-semibold text-slate-900">OPA Imprimerie</span>.
                Notre équipe technique vous répondra sous 24h ouvrées.
              </>
            )}
          </DialogDescription>
        </DialogHeader>

        <DialogFooter className="mt-4 sm:justify-center">
          <Button
            type="button"
            onClick={() => onOpenChange(false)}
            className="w-full sm:w-auto min-w-[180px] h-11 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-semibold text-sm"
          >
            {actionLabel}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
