const education = [
  {
    institution: 'Cambodia Academy of Digital Technology (CADT)',
    program: 'Bachelor of Computer Science',
    period: 'September 2028',
    location: 'Phnom Penh, Cambodia',
    accent: 'border-t-[#e4936f]',
  },
  {
    institution: 'Harpswell Foundation',
    program: 'Certificate in Leadership',
    period: 'July 2028',
    location: 'Phnom Penh, Cambodia',
    accent: 'border-t-[#8c7562]',
  },
];

export default function Education() {
  return (
    <section
      aria-labelledby="education-title"
      className="scroll-mt-20 border-b border-[#40362e] py-6 sm:py-7"
      id="education"
    >
      <h2
        className="mb-5 font-serif text-3xl font-semibold tracking-tight sm:text-4xl"
        id="education-title"
      >
        Education
      </h2>

      <div className="grid gap-4 md:grid-cols-2">
        {education.map((item) => (
          <article
            className={`rounded-b-xl border-t-[5px] bg-[#25211e] p-6 motion-safe:transition-[transform,box-shadow] motion-safe:duration-300 motion-safe:hover:-translate-y-1 motion-safe:hover:shadow-md ${item.accent}`}
            key={item.institution}
          >
            <h3 className="font-serif text-xl font-semibold tracking-tight">
              {item.program}
            </h3>
            <p className="mt-2 text-sm font-medium text-[#e4936f]">
              {item.institution}
            </p>
            <p className="mt-4 text-xs text-[#c1b2a1]">
              {item.location} <span aria-hidden="true">·</span> {item.period}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
