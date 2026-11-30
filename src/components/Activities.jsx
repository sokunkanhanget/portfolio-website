const activities = [
  {
    title: 'Next-Gen Engagement Program - Batch III',
    role: 'Trainer',
    period: 'August 2026 – September 2026',
    description:
      'Taught a five-week JavaScript training course covering Git, GitHub, and the fundamentals of JavaScript.',
  },
  {
    title: 'Code Club, Harpswell Foundation',
    role: 'Code Club Leader',
    period: 'February 2026 – August 2026',
    description:
      'Mentored junior students in UI/UX design using Figma, version control with Git and GitHub, and the fundamentals of frontend development.',
  },
  {
    title: 'Technovation Girls Cambodia & Future Digital Talents 2026',
    role: 'Community Lead',
    period: 'January 2026 – June 2026',
    description:
      'Supported, guided, mentored, and coordinated trainers, students, and mentors throughout the competition.',
  },
  {
    title: 'Riel Hackathon for Kids Competition 2025',
    role: 'Mentor',
    period: 'September 2025',
    description:
      'Mentored students in developing and refining innovation ideas into practical, trustworthy business concepts that address real-world problems.',
  },
];

export default function Activities() {
  return (
    <section
      aria-labelledby="activities-title"
      className="scroll-mt-20 border-b border-[#40362e] py-6 sm:py-7"
      id="activities"
    >
      <h2
        className="mb-5 font-serif text-3xl font-semibold tracking-tight sm:text-4xl"
        id="activities-title"
      >
        Leadership and Extra-Curricular Activities
      </h2>

      <div className="grid gap-3.5 md:grid-cols-2 lg:grid-cols-3">
        {activities.map((activity) => (
          <article
            className="overflow-hidden rounded-b-xl border-t-4 border-[#e4936f] bg-[#25211e] p-4 motion-safe:transition-[transform,box-shadow] motion-safe:duration-300 motion-safe:hover:-translate-y-1 motion-safe:hover:shadow-md"
            key={activity.title}
          >
            <h3 className="text-sm font-semibold leading-snug">
              {activity.title}
            </h3>
            <p className="mt-1 text-xs font-medium text-[#e4936f]">
              {activity.role}
            </p>
            <p className="mt-1 text-xs text-[#c1b2a1]">{activity.period}</p>
            <p className="mt-3 text-xs leading-relaxed text-[#c1b2a1]">
              {activity.description}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
