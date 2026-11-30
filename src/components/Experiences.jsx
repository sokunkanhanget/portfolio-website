const experiences = [
  {
    role: 'Web Designer/Developer',
    organization: 'Next-Gen Engagement Program',
    period: 'February 2026 – October 2026',
    description:
      'I kept the program website useful and up to date by adding, updating, and organizing content to improve its functionality and user experience. I also designed registration forms and links for students, sponsors, and partners, built a merchandise registration system and admin dashboard, and created a chatbot interface where project builders can ask questions or make requests.',
    accent: 'border-l-[#e4936f]',
  },
];

export default function Experiences() {
  return (
    <section
      aria-labelledby="experiences-title"
      className="scroll-mt-20 border-b border-[#40362e] py-6 sm:py-7"
      id="experiences"
    >
      <h2
        className="mb-5 font-serif text-3xl font-semibold tracking-tight sm:text-4xl"
        id="experiences-title"
      >
        Experiences
      </h2>

      <div className="grid gap-4">
        {experiences.map((experience) => (
          <article
            className={`rounded-xl border-l-[5px] bg-[#25211e] p-6 motion-safe:transition-[transform,box-shadow] motion-safe:duration-300 motion-safe:hover:-translate-y-1 motion-safe:hover:shadow-md sm:p-8 ${experience.accent}`}
            key={experience.role}
          >
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              <h3 className="font-serif text-xl font-semibold tracking-tight">
                {experience.role}
              </h3>
              <p className="text-xs text-[#c1b2a1]">{experience.period}</p>
            </div>
            <p className="mt-2 text-sm font-medium text-[#e4936f]">
              {experience.organization}
            </p>
            <p className="mt-4 max-w-3xl text-sm leading-relaxed text-[#c1b2a1]">
              {experience.description}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
