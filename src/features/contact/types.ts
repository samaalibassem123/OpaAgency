export interface ContactFormData {
  fullName: string;
  company?: string;
  phone: string;
  email: string;
  serviceType: string;
  quantity: string;
  paperFinishPreference?: string;
  projectDetails?: string;
}

export interface ContactServiceOption {
  id: string;
  label: string;
  tag: string;
}

export type ContactFieldErrors = Partial<Record<keyof ContactFormData, string>>;

export type ContactSubmissionResult = {
  success: boolean;
  message?: string;
  error?: string;
  fieldErrors?: ContactFieldErrors;
};
