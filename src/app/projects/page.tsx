export default function ProjectsPage() {
  const projects = [
    {
      title: "Case Study A",
      description: "Short description of the problem, approach, and outcome.",
      href: "#",
    },
    {
      title: "Case Study B",
      description: "Short description of the problem, approach, and outcome.",
      href: "#",
    },
    {
      title: "Case Study C",
      description: "Short description of the problem, approach, and outcome.",
      href: "#",
    },
  ];

  return (
    <section className="mx-auto max-w-5xl px-4 py-12 sm:py-16">
      <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight">Projects</h1>
      <p className="mt-3 opacity-80">Selected work and case studies.</p>
      <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
        {projects.map((p) => (
          <a key={p.title} href={p.href} className="group rounded-lg border border-black/10 dark:border-white/15 p-5 hover:bg-black/5 dark:hover:bg-white/5 transition">
            <h2 className="text-lg font-medium group-hover:underline">{p.title}</h2>
            <p className="mt-2 text-sm opacity-80">{p.description}</p>
          </a>
        ))}
      </div>
    </section>
  );
}


