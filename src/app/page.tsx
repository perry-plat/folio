export default function Home() {
  return (
    <section className="mx-auto max-w-5xl px-4 py-20 sm:py-28">
      <h1 className="text-4xl sm:text-5xl font-semibold tracking-tight">Designer & Frontend Developer</h1>
      <p className="mt-4 max-w-2xl text-base/7 opacity-80">
        I craft clean interfaces and delightful interactions. Selected case studies below,
        plus a short bio and ways to get in touch.
      </p>
      <div className="mt-8 flex gap-3">
        <a href="/projects" className="inline-flex items-center rounded-md bg-foreground text-background px-4 py-2 text-sm font-medium hover:opacity-90">
          View Projects
        </a>
        <a href="/contact" className="inline-flex items-center rounded-md border border-black/10 dark:border-white/15 px-4 py-2 text-sm font-medium hover:bg-black/5 dark:hover:bg-white/5">
          Contact
        </a>
      </div>
    </section>
  );
}
