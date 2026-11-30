"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { GlassRevealOpa, MARK_OPA_SVG } from "@/components/ui/liquid-glass-logo-reveal";

export default function Loading() {
  const [mounted, setMounted] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    setMounted(true);
    const mobile =
      window.innerWidth < 768 ||
      /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);
    setIsMobile(mobile);
  }, []);

  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-white text-slate-900 select-none">
      {/* Logo Presentation: High-Performance Vector Emblem on SSR & Mobile, WebGL on Desktop */}
      <div className="w-[240px] h-[240px] sm:w-[360px] sm:h-[360px] relative flex items-center justify-center">
        {!mounted || isMobile ? (
          <motion.div
            initial={{ scale: 0.85, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="w-36 h-36 flex items-center justify-center [&_svg]:w-full [&_svg]:h-full"
            dangerouslySetInnerHTML={{ __html: MARK_OPA_SVG }}
          />
        ) : (
          <GlassRevealOpa
            loop={true}
            className="w-full h-full"
          />
        )}
      </div>

      {/* Subtitle & CMYK Branding Accents */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.5 }}
        className="mt-2 flex flex-col items-center text-center px-4"
      >
        <div className="flex items-center gap-2 mb-1.5">
          <span className="w-2 h-2 rounded-full bg-[#2DB8D3] animate-pulse" />
          <span className="w-2 h-2 rounded-full bg-[#D41A78] animate-pulse delay-75" />
          <span className="w-2 h-2 rounded-full bg-[#F3C215] animate-pulse delay-150" />
          <span className="text-xs uppercase tracking-widest font-bold text-slate-900">
            OPA Imprimerie
          </span>
        </div>
        <p className="text-[11px] uppercase tracking-wider text-slate-400 font-semibold">
          L&apos;Artisanat de Précision • Chargement de l&apos;Atelier
        </p>
      </motion.div>
    </div>
  );
}
