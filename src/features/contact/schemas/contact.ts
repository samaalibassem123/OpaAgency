import { z } from "zod";

export const contactFormSchema = z.object({
  fullName: z
    .string()
    .min(2, "Le nom doit comporter au moins 2 caractères")
    .max(100, "Le nom ne peut pas dépasser 100 caractères"),
  company: z.string().max(100).optional(),
  phone: z
    .string()
    .min(8, "Veuillez renseigner un numéro de téléphone valide")
    .max(25, "Numéro trop long"),
  email: z.string().email("Veuillez renseigner une adresse email valide"),
  serviceType: z.string().min(1, "Veuillez sélectionner un domaine de fabrication"),
  quantity: z.string().min(1, "Veuillez sélectionner une estimation de volume"),
  paperFinishPreference: z.string().max(300).optional(),
  projectDetails: z.string().max(2000).optional(),
});

export type ContactFormSchema = z.infer<typeof contactFormSchema>;
