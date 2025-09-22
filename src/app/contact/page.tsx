export default function ContactPage() {
  return (
    <section className="mx-auto max-w-3xl px-4 py-12 sm:py-16">
      <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight">Contact</h1>
      <p className="mt-3 opacity-80">Prefer email? I’ll reply within 1–2 business days.</p>
      <div className="mt-6">
        <a href="mailto:hello@example.com" className="inline-flex items-center rounded-md bg-foreground text-background px-4 py-2 text-sm font-medium hover:opacity-90">
          hello@example.com
        </a>
      </div>
      <div className="mt-6 text-sm opacity-80">
        Or reach out on <a className="underline" href="#" target="_blank" rel="noreferrer">LinkedIn</a>.
      </div>
    </section>
  );
}


