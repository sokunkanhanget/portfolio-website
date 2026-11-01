const activities = [
  {
    title: 'Technovation Girls Cambodia & Future Digital Talents 2026',
    role: 'Community Lead',
    period: 'January – June 2026',
    description:
      'Supported, guided, mentored, and coordinated trainers, students, and mentors throughout the competition.',
  },
  {
    title: 'Next-Gen Engagement Program - Batch III',
    role: 'Trainer',
    period: 'August 2026 – September 2026',
    description:
      'Taught a five-week JavaScript training course, covering Git, GitHub, and the fundamentals of JavaScript.',
  },
  {
    title: 'Code Club - Harpswell Foundation',
    role: 'Code Club Member',
    period: 'February 2026 – August 2026',
    description:
      'Mentored junior students in UI/UX design using Figma, version control with Git and GitHub, and the fundamentals of frontend development.',
  },
];

export default function Activities() {
  return (
    <section
      aria-labelledby="activities-title"
      className="scroll-mt-20 border-b border-[#dfc9a8] py-6 sm:py-7"
      id="activities"
    >
      <h2
        className="mb-5 font-serif text-3xl font-semibold tracking-tight sm:text-4xl"
        id="activities-title"
      >
        Activities
      </h2>

      <div className="grid gap-3.5 md:grid-cols-2 lg:grid-cols-3">
        {activities.map((activity) => (
          <article
            className="overflow-hidden rounded-b-xl border-t-4 border-[#c85d3a] bg-[#fffaf1] p-4 motion-safe:transition-[transform,box-shadow] motion-safe:duration-300 motion-safe:hover:-translate-y-1 motion-safe:hover:shadow-md"
            key={activity.title}
          >
            <h3 className="text-sm font-semibold leading-snug">
              {activity.title}
            </h3>
            <p className="mt-1 text-xs font-medium text-[#bd5434]">
              {activity.role}
            </p>
            <p className="mt-1 text-xs text-[#725d4b]">{activity.period}</p>
            <p className="mt-3 text-xs leading-relaxed text-[#725d4b]">
              {activity.description}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
