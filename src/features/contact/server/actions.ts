"use server";

import { contactFormSchema } from "../schemas/contact";
import { ContactFieldErrors, ContactFormData, ContactSubmissionResult } from "../types";

/**
 * Server action to submit contact / quote requests (ready for Google Sheets, webhook, or CRM integration)
 */
export async function submitContactAction(
  rawData: ContactFormData
): Promise<ContactSubmissionResult> {
  const parsed = contactFormSchema.safeParse(rawData);

  if (!parsed.success) {
    const fieldErrors: ContactFieldErrors = {};
    for (const issue of parsed.error.issues) {
      const field = issue.path[0] as keyof ContactFormData | undefined;
      if (field && !fieldErrors[field]) {
        fieldErrors[field] = issue.message;
      }
    }
    const errorMsg = parsed.error.issues[0]?.message || "Données de formulaire invalides.";
    return {
      success: false,
      error: errorMsg,
      fieldErrors,
    };
  }

  try {
    // Note: When you are ready to connect to Google Sheets,
    // you can insert your Google Sheets API / Webhook call here.
    // e.g.:
    // const googleSheetWebhookUrl = process.env.GOOGLE_SHEET_WEBHOOK_URL;
    // if (googleSheetWebhookUrl) {
    //   await fetch(googleSheetWebhookUrl, { method: 'POST', body: JSON.stringify(parsed.data) });
    // }

    return {
      success: true,
      message: "Demande enregistrée avec succès.",
    };
  } catch (error) {
    console.error("Error submitting contact action:", error);
    return {
      success: false,
      error: "Une erreur technique est survenue lors de l'enregistrement.",
    };
  }
}
