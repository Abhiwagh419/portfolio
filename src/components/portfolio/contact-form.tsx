import { useState, type FormEvent } from "react";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { buildMailtoUrl, contactSchema } from "@/lib/api";

type ContactField = "name" | "email" | "message";
type ContactValues = Record<ContactField, string>;
type ContactErrors = Partial<Record<ContactField, string>>;
type FormState = "idle" | "opened" | "error";

const emptyValues: ContactValues = { name: "", email: "", message: "" };

export function ContactForm() {
  const [values, setValues] = useState<ContactValues>(emptyValues);
  const [website, setWebsite] = useState("");
  const [errors, setErrors] = useState<ContactErrors>({});
  const [formState, setFormState] = useState<FormState>("idle");

  const handleChange = (field: ContactField, value: string) => {
    setValues((current) => ({ ...current, [field]: value }));
    setErrors({});
    setFormState("idle");
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const parsed = contactSchema.safeParse({ ...values, website });

    if (!parsed.success) {
      const nextErrors: ContactErrors = {};
      for (const issue of parsed.error.issues) {
        const field = issue.path[0];
        if ((field === "name" || field === "email" || field === "message") && !nextErrors[field]) {
          nextErrors[field] = issue.message;
        }
      }
      setErrors(nextErrors);
      setFormState("idle");
      return;
    }

    setErrors({});
    try {
      const url = buildMailtoUrl(parsed.data);
      if (url) window.location.href = url;
      setFormState("opened");
    } catch {
      setFormState("error");
    }
  };

  return (
    <form className="contact-form" onSubmit={handleSubmit} noValidate>
      <div className="honeypot-field" aria-hidden="true">
        <Label htmlFor="contact-website">Website</Label>
        <Input
          id="contact-website"
          name="website"
          type="text"
          autoComplete="off"
          tabIndex={-1}
          value={website}
          onChange={(event) => setWebsite(event.target.value)}
        />
      </div>

      <div className="form-field">
        <Label className="contact-form-label" htmlFor="contact-name">
          Name
        </Label>
        <Input
          className="contact-input"
          id="contact-name"
          name="name"
          autoComplete="name"
          maxLength={80}
          required
          value={values.name}
          aria-invalid={Boolean(errors.name)}
          aria-describedby={errors.name ? "contact-name-error" : undefined}
          onChange={(event) => handleChange("name", event.target.value)}
        />
        {errors.name ? (
          <p className="field-error" id="contact-name-error">
            {errors.name}
          </p>
        ) : null}
      </div>

      <div className="form-field">
        <Label className="contact-form-label" htmlFor="contact-email">
          Email
        </Label>
        <Input
          className="contact-input"
          id="contact-email"
          name="email"
          type="email"
          autoComplete="email"
          maxLength={254}
          required
          value={values.email}
          aria-invalid={Boolean(errors.email)}
          aria-describedby={errors.email ? "contact-email-error" : undefined}
          onChange={(event) => handleChange("email", event.target.value)}
        />
        {errors.email ? (
          <p className="field-error" id="contact-email-error">
            {errors.email}
          </p>
        ) : null}
      </div>

      <div className="form-field form-field-message">
        <Label className="contact-form-label" htmlFor="contact-message">
          Message
        </Label>
        <Textarea
          className="contact-textarea"
          id="contact-message"
          name="message"
          maxLength={2000}
          required
          value={values.message}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "contact-message-error" : undefined}
          onChange={(event) => handleChange("message", event.target.value)}
        />
        {errors.message ? (
          <p className="field-error" id="contact-message-error">
            {errors.message}
          </p>
        ) : null}
      </div>

      {formState === "opened" ? (
        <p className="form-feedback success" role="status">
          Your email app should open with the message filled in. If nothing opens, copy my address
          instead.
        </p>
      ) : null}
      {formState === "error" ? (
        <p className="form-feedback" role="alert">
          That didn’t work. Please email me directly instead.
        </p>
      ) : null}

      <div className="form-actions">
        <Button className="form-submit" type="submit">
          Write the email
          <ArrowUpRight aria-hidden="true" />
        </Button>
        <p className="form-note">Opens your email app with this message ready to send.</p>
      </div>
    </form>
  );
}
