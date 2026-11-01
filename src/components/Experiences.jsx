const experiences = [
  {
    role: 'Web Designer/Developer',
    organization: 'Next-Gen Engagement Program - IDT',
    period: 'February 2026 – October 2026',
    description:
      'Developed a registration system, website, and admin dashboard for merchandise management.',
    accent: 'border-l-[#c85d3a]',
  },
];

export default function Experiences() {
  return (
    <section
      aria-labelledby="experiences-title"
      className="scroll-mt-20 border-b border-[#dfc9a8] py-6 sm:py-7"
      id="experiences"
    >
      <h2
        className="mb-5 font-serif text-3xl font-semibold tracking-tight sm:text-4xl"
        id="experiences-title"
      >
        Experiences
      </h2>

      <div className="grid gap-3.5">
        {experiences.map((experience) => (
          <article
            className={`rounded-r-xl border-l-[5px] bg-[#fffaf1] px-6 py-4 motion-safe:transition-[transform,box-shadow] motion-safe:duration-300 motion-safe:hover:-translate-y-1 motion-safe:hover:shadow-md sm:px-7 ${experience.accent}`}
            key={experience.role}
          >
            <h3 className="font-semibold">{experience.role}</h3>
            <p className="mt-1 text-sm font-medium text-[#bd5434]">
              {experience.organization}
            </p>
            <p className="mt-1 text-xs text-[#725d4b]">{experience.period}</p>
            <p className="mt-1.5 text-xs leading-relaxed text-[#725d4b]">
              {experience.description}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
