const skillSections = [
  {
    title: 'Hard Skills',
    categories: [
      {
        title: 'Web Development',
        skills: ['HTML', 'CSS', 'JavaScript'],
      },
      {
        title: 'Frameworks & Libraries',
        skills: ['React.js', 'Next.js', 'Node.js', 'Express.js', 'Tailwind CSS'],
      },
      {
        title: 'App Development',
        skills: ['Flutter', 'Dart'],
      },
      {
        title: 'Programming Languages',
        skills: ['C', 'C++', 'C#'],
      },
      {
        title: 'Database',
        skills: ['SQL'],
      },
      {
        title: 'Tools',
        skills: ['Git & GitHub', 'Figma (UI/UX)'],
      },
    ],
    style: 'bg-[#483528] text-[#f3ece2]',
  },
  {
    title: 'Soft Skills',
    categories: [
      {
        title: '',
        skills: [
          'Communication',
          'Public Speaking',
          'Leadership',
          'Problem-Solving & Critical Thinking',
          'Teamwork & Time Management',
        ],
      },
    ],
    style: 'bg-[#62432f] text-[#ffd1b6]',
  },
  {
    title: 'Languages',
    categories: [
      {
        title: '',
        skills: ['Khmer (Fluent)', 'English (Fluent)'],
      },
    ],
    style: 'border-2 border-[#8c7562] text-[#f0e5d7]',
  },
];

export default function Skills() {
  return (
    <section
      aria-labelledby="skills-title"
      className="scroll-mt-20 border-b border-[#40362e] py-6 sm:py-7"
      id="skills"
    >
      <h2
        className="mb-6 font-serif text-3xl font-semibold tracking-tight sm:text-4xl"
        id="skills-title"
      >
        Skills
      </h2>

      <div className="grid gap-5">
        {skillSections.map((section) => (
          <div className="grid gap-3" key={section.title}>
            <h3 className="text-sm font-semibold sm:text-base">
              {section.title}
            </h3>
            <div className="grid gap-3 sm:grid-cols-2">
              {section.categories.map((category) => (
                <div className="grid gap-2" key={category.title || section.title}>
                  {category.title && (
                    <h4 className="text-xs font-medium text-[#c1b2a1] sm:text-sm">
                      {category.title}
                    </h4>
                  )}
                  <ul
                    className={`flex flex-wrap gap-2.5 ${
                      section.title === 'Soft Skills' ? 'xl:flex-nowrap' : ''
                    }`}
                  >
                    {category.skills.map((skill) => (
                      <li
                        className={`inline-flex min-h-[34px] items-center justify-center rounded-full px-4 py-1 text-center text-xs font-medium sm:text-sm ${
                          section.title === 'Soft Skills' ? 'xl:whitespace-nowrap' : ''
                        } ${section.style}`}
                        key={skill}
                      >
                        {skill}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
