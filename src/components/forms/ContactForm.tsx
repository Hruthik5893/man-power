"use client";

import Link from "next/link";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AlertCircle, CheckCircle2, Loader2, Send } from "lucide-react";
import {
  contactFormSchema,
  type ContactFormValues,
} from "@/lib/validations/contact";
import { ContactFormFields } from "@/components/forms/ContactFormFields";
import "@/styles/contact.css";

export function ContactForm() {
  const [submitState, setSubmitState] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [serverMessage, setServerMessage] = useState("");

  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      fullName: "",
      companyName: "",
      email: "",
      phone: "",
      serviceRequired: "",
      workersRequired: "",
      workLocation: "",
      message: "",
      privacyConsent: false,
      website: "",
    },
  });

  const onSubmit = async (values: ContactFormValues) => {
    if (submitState === "submitting") return;
    setSubmitState("submitting");
    setServerMessage("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });

      const payload = (await response.json()) as {
        message?: string;
        error?: string;
        fieldErrors?: Record<string, string>;
      };

      if (!response.ok) {
        if (payload.fieldErrors) {
          for (const [key, msg] of Object.entries(payload.fieldErrors)) {
            setError(key as keyof ContactFormValues, { message: msg });
          }
        }
        setSubmitState("error");
        setServerMessage(
          payload.error ||
            "Could not send your enquiry. Please check your details and try again."
        );
        return;
      }

      setSubmitState("success");
      setServerMessage(
        payload.message ||
          "Thank you. Your manpower enquiry has been received by our team."
      );
      reset();
    } catch {
      setSubmitState("error");
      setServerMessage(
        "Network error occurred while submitting. Please verify your connection or call us directly."
      );
    }
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="enquiry-form"
      aria-label="Manpower enquiry form"
    >
      <div className="sr-only" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input
          id="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          {...register("website")}
        />
      </div>

      <ContactFormFields register={register} errors={errors} />

      <div className="form-consent">
        <input
          id="privacyConsent"
          type="checkbox"
          {...register("privacyConsent")}
        />
        <label htmlFor="privacyConsent">
          I agree to the{" "}
          <Link href="/privacy-policy">Privacy Policy</Link> and consent to KBM
          Manpower Supply contacting me regarding this enquiry.
        </label>
      </div>
      {errors.privacyConsent ? (
        <p role="alert" className="form-error" style={{ marginTop: "0.4rem" }}>
          {errors.privacyConsent.message}
        </p>
      ) : null}

      {submitState === "success" ? (
        <div role="status" className="form-status is-success">
          <CheckCircle2 size={18} aria-hidden="true" />
          <p>{serverMessage}</p>
        </div>
      ) : null}

      {submitState === "error" ? (
        <div role="alert" className="form-status is-error">
          <AlertCircle size={18} aria-hidden="true" />
          <p>{serverMessage}</p>
        </div>
      ) : null}

      <button
        type="submit"
        disabled={submitState === "submitting"}
        className="btn-brass form-submit"
      >
        {submitState === "submitting" ? (
          <>
            <Loader2 size={16} aria-hidden="true" />
            Sending Enquiry...
          </>
        ) : (
          <>
            <Send size={16} aria-hidden="true" />
            Submit Enquiry
          </>
        )}
      </button>
    </form>
  );
}
