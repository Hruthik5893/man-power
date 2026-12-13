import { z } from "zod";

const INDIAN_PHONE_REGEX = /^(?:\+91[\s-]?)?[6-9]\d{9}$/;

export const contactFormSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Please enter your full name (at least 2 characters).")
    .max(100, "Full name must not exceed 100 characters."),
  companyName: z
    .string()
    .trim()
    .min(2, "Please enter your company or organization name.")
    .max(120, "Company name must not exceed 120 characters."),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .max(150, "Email address is too long."),
  phone: z
    .string()
    .trim()
    .regex(
      INDIAN_PHONE_REGEX,
      "Please enter a valid 10-digit Indian mobile number (optionally prefixed with +91)."
    ),
  serviceRequired: z
    .string()
    .trim()
    .min(2, "Please select the service you require.")
    .max(100, "Invalid service selection."),
  workersRequired: z
    .string()
    .trim()
    .min(1, "Please specify the number of workers required.")
    .max(20, "Please enter a valid worker count."),
  workLocation: z
    .string()
    .trim()
    .min(2, "Please enter the work location or site area.")
    .max(150, "Work location must not exceed 150 characters."),
  message: z
    .string()
    .trim()
    .min(10, "Please provide a brief description of your requirement (min 10 characters).")
    .max(2000, "Message must not exceed 2000 characters."),
  privacyConsent: z.boolean().refine((value) => value === true, {
    message: "Please accept the privacy policy to submit your enquiry.",
  }),
  website: z.string().max(0, "Invalid submission.").optional(),
});

export type ContactFormValues = z.infer<typeof contactFormSchema>;
