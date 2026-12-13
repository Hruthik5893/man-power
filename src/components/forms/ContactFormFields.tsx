import type { FieldErrors, UseFormRegister } from "react-hook-form";
import type { ContactFormValues } from "@/lib/validations/contact";
import { ALL_SERVICES } from "@/config/services";

interface ContactFormFieldsProps {
  register: UseFormRegister<ContactFormValues>;
  errors: FieldErrors<ContactFormValues>;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p role="alert" className="form-error">
      {message}
    </p>
  );
}

export function ContactFormFields({ register, errors }: ContactFormFieldsProps) {
  return (
    <>
      <div className="form-grid">
        <div className="form-field">
          <label htmlFor="fullName" className="form-label">
            Full Name *
          </label>
          <input
            id="fullName"
            type="text"
            autoComplete="name"
            placeholder="Your full name"
            aria-invalid={Boolean(errors.fullName)}
            className="form-input"
            {...register("fullName")}
          />
          <FieldError message={errors.fullName?.message} />
        </div>

        <div className="form-field">
          <label htmlFor="companyName" className="form-label">
            Company Name *
          </label>
          <input
            id="companyName"
            type="text"
            autoComplete="organization"
            placeholder="Company or facility name"
            aria-invalid={Boolean(errors.companyName)}
            className="form-input"
            {...register("companyName")}
          />
          <FieldError message={errors.companyName?.message} />
        </div>

        <div className="form-field">
          <label htmlFor="email" className="form-label">
            Email Address *
          </label>
          <input
            id="email"
            type="email"
            autoComplete="email"
            placeholder="name@company.com"
            aria-invalid={Boolean(errors.email)}
            className="form-input"
            {...register("email")}
          />
          <FieldError message={errors.email?.message} />
        </div>

        <div className="form-field">
          <label htmlFor="phone" className="form-label">
            Mobile Number *
          </label>
          <input
            id="phone"
            type="tel"
            autoComplete="tel"
            placeholder="+91 98765 43210"
            aria-invalid={Boolean(errors.phone)}
            className="form-input"
            {...register("phone")}
          />
          <FieldError message={errors.phone?.message} />
        </div>

        <div className="form-field">
          <label htmlFor="serviceRequired" className="form-label">
            Service Required *
          </label>
          <select
            id="serviceRequired"
            aria-invalid={Boolean(errors.serviceRequired)}
            className="form-select"
            {...register("serviceRequired")}
          >
            <option value="">Select a service...</option>
            {ALL_SERVICES.map((service) => (
              <option key={service.slug} value={service.title}>
                {service.title}
              </option>
            ))}
          </select>
          <FieldError message={errors.serviceRequired?.message} />
        </div>

        <div className="form-field">
          <label htmlFor="workersRequired" className="form-label">
            Number of Workers *
          </label>
          <input
            id="workersRequired"
            type="text"
            inputMode="numeric"
            placeholder="e.g. 15"
            aria-invalid={Boolean(errors.workersRequired)}
            className="form-input"
            {...register("workersRequired")}
          />
          <FieldError message={errors.workersRequired?.message} />
        </div>
      </div>

      <div className="form-field" style={{ marginTop: "1.25rem" }}>
        <label htmlFor="workLocation" className="form-label">
          Work Location *
        </label>
        <input
          id="workLocation"
          type="text"
          placeholder="Area / Industrial zone / City"
          aria-invalid={Boolean(errors.workLocation)}
          className="form-input"
          {...register("workLocation")}
        />
        <FieldError message={errors.workLocation?.message} />
      </div>

      <div className="form-field" style={{ marginTop: "1.25rem" }}>
        <label htmlFor="message" className="form-label">
          Message *
        </label>
        <textarea
          id="message"
          rows={4}
          placeholder="Describe shift timings, duration, skill profile, or site details..."
          aria-invalid={Boolean(errors.message)}
          className="form-textarea"
          {...register("message")}
        />
        <FieldError message={errors.message?.message} />
      </div>
    </>
  );
}
