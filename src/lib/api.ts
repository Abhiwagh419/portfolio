import { z } from "zod";
import { site } from "@/data/site";

export const contactSchema = z.object({
  name: z.string().trim().min(1, "Add your name.").max(80, "Name must be 80 characters or fewer."),
  email: z
    .string()
    .trim()
    .email("Enter a valid email address.")
    .max(254, "Email must be 254 characters or fewer."),
  message: z
    .string()
    .trim()
    .min(1, "Add a short message.")
    .max(2000, "Message must be 2,000 characters or fewer."),
  website: z.string().max(180, "Invalid form submission.").default(""),
});

export type ContactData = z.infer<typeof contactSchema>;

/**
 * The contact form has no server behind it. It validates the input and then builds a
 * mailto: link, so the visitor's own email app sends the message from their address.
 *
 * Returns null when the hidden honeypot field is filled in (a bot), so nothing opens.
 */
export function buildMailtoUrl(data: ContactData): string | null {
  const validated = contactSchema.parse(data);
  if (validated.website.trim().length > 0) return null;

  const subject = `Portfolio message from ${validated.name}`;
  const body = `${validated.message}\n\n${validated.name}\n${validated.email}`;
  return `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
