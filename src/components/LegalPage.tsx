import { useState, type FormEvent } from "react";
import { z } from "zod";

import { Button } from "@/components/ui/button";
import { getLegalPageContent, type LegalPageSlug } from "@/lib/legal-content";
import { useLocale } from "@/lib/i18n";

type ContactValues = { name: string; email: string; message: string };

const EMPTY_CONTACT_VALUES: ContactValues = { name: "", email: "", message: "" };

export function LegalPage({ page }: { page: LegalPageSlug }) {
  const { locale } = useLocale();
  const content = getLegalPageContent(page, locale);
  const [values, setValues] = useState<ContactValues>(EMPTY_CONTACT_VALUES);
  const [errors, setErrors] = useState<Partial<Record<keyof ContactValues, string[]>>>({});
  const [submitted, setSubmitted] = useState(false);

  const formCopy = content.form;
  const contactSchema = formCopy
    ? z.object({
        name: z
          .string()
          .trim()
          .min(1, formCopy.required)
          .max(100, formCopy.nameTooLong),
        email: z
          .string()
          .trim()
          .min(1, formCopy.required)
          .max(254, formCopy.invalidEmail)
          .email(formCopy.invalidEmail),
        message: z
          .string()
          .trim()
          .min(1, formCopy.required)
          .max(2000, formCopy.messageTooLong),
      })
    : null;

  const updateField = (field: keyof ContactValues, value: string) => {
    setValues((current) => ({ ...current, [field]: value }));
    setErrors((current) => {
      const next = { ...current };
      delete next[field];
      return next;
    });
    setSubmitted(false);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!contactSchema) return;

    const result = contactSchema.safeParse(values);
    if (!result.success) {
      setErrors(result.error.flatten().fieldErrors);
      setSubmitted(false);
      return;
    }

    // لا يرسل النموذج البيانات إلى الخادم؛ يعرض تأكيداً محلياً فقط.
    setErrors({});
    setValues(EMPTY_CONTACT_VALUES);
    setSubmitted(true);
  };

  return (
    <main className="mx-auto w-full max-w-5xl px-4 py-10 md:py-14" lang={locale} dir={locale === "ar" ? "rtl" : "ltr"}>
      <article className="mx-auto max-w-3xl">
        <h1 className="font-heading text-3xl font-extrabold leading-tight text-foreground md:text-4xl">
          {content.title.split(" | ")[0]}
        </h1>

        <div className="mt-8 space-y-8">
          {content.sections.map((section) => (
            <section key={section.heading} className="border-t border-border pt-6">
              <h2 className="font-heading text-xl font-bold text-foreground">{section.heading}</h2>
              {section.paragraphs?.map((paragraph, index) => (
                <p key={`${section.heading}-${index}`} className="mt-3 whitespace-pre-line leading-8 text-muted-foreground">
                  {paragraph.text}{" "}
                  {paragraph.link ? (
                    <a
                      href={paragraph.link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-primary underline underline-offset-4"
                    >
                      {paragraph.link.label}
                    </a>
                  ) : null}
                </p>
              ))}
              {section.bullets ? (
                <ul className="mt-3 list-disc space-y-2 ps-6 leading-8 text-muted-foreground">
                  {section.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}
                </ul>
              ) : null}
            </section>
          ))}
        </div>

        {formCopy ? (
          <section aria-labelledby="contact-form-heading" className="mt-10 border-t border-border pt-6">
            <h2 id="contact-form-heading" className="font-heading text-xl font-bold text-foreground">
              {formCopy.heading}
            </h2>
            <p className="mt-2 leading-7 text-muted-foreground">{formCopy.intro}</p>
            <form className="mt-6 space-y-5" noValidate onSubmit={handleSubmit}>
              <div className="space-y-2">
                <label htmlFor="contact-name" className="text-sm font-semibold text-foreground">{formCopy.name}</label>
                <input
                  id="contact-name"
                  name="name"
                  autoComplete="name"
                  required
                  maxLength={100}
                  value={values.name}
                  onChange={(event) => updateField("name", event.currentTarget.value)}
                  aria-invalid={Boolean(errors.name?.length)}
                  aria-describedby="contact-name-error"
                  className="min-h-11 w-full rounded-md border border-input bg-background px-3 py-2 text-sm text-foreground outline-none transition focus-visible:ring-2 focus-visible:ring-ring"
                />
                {errors.name?.[0] ? <p id="contact-name-error" role="alert" className="text-sm text-destructive">{errors.name[0]}</p> : null}
              </div>
              <div className="space-y-2">
                <label htmlFor="contact-email" className="text-sm font-semibold text-foreground">{formCopy.email}</label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  maxLength={254}
                  value={values.email}
                  onChange={(event) => updateField("email", event.currentTarget.value)}
                  aria-invalid={Boolean(errors.email?.length)}
                  aria-describedby="contact-email-error"
                  className="min-h-11 w-full rounded-md border border-input bg-background px-3 py-2 text-sm text-foreground outline-none transition focus-visible:ring-2 focus-visible:ring-ring"
                />
                {errors.email?.[0] ? <p id="contact-email-error" role="alert" className="text-sm text-destructive">{errors.email[0]}</p> : null}
              </div>
              <div className="space-y-2">
                <label htmlFor="contact-message" className="text-sm font-semibold text-foreground">{formCopy.message}</label>
                <textarea
                  id="contact-message"
                  name="message"
                  required
                  maxLength={2000}
                  rows={6}
                  value={values.message}
                  onChange={(event) => updateField("message", event.currentTarget.value)}
                  aria-invalid={Boolean(errors.message?.length)}
                  aria-describedby="contact-message-error"
                  className="w-full resize-y rounded-md border border-input bg-background px-3 py-2 text-sm leading-7 text-foreground outline-none transition focus-visible:ring-2 focus-visible:ring-ring"
                />
                {errors.message?.[0] ? <p id="contact-message-error" role="alert" className="text-sm text-destructive">{errors.message[0]}</p> : null}
              </div>
              <Button type="submit">{formCopy.submit}</Button>
              {submitted ? (
                <p role="status" className="leading-7 text-primary">{formCopy.success}</p>
              ) : null}
            </form>
          </section>
        ) : null}
      </article>
    </main>
  );
}