import { Medal, Star, Trophy } from 'lucide-react';

const achievements = [
  {
    icon: Trophy,
    title: 'Best Innovation Award',
    organization: 'Next-Gen Engagement Program · 2026',
    description:
      'Successfully developed and completed a project within five weeks under the theme of Digital, Media, and Information Literacy (DMIL).',
  },
  {
    icon: Medal,
    title: 'Top 1 – Public Speaking',
    organization: 'Cambodia Youth Network Association · 2022',
    description:
      'Participated in a public speaking competition focused on environmental awareness and sustainability.',
  },
  {
    icon: Star,
    title: 'Camp Surf-Vival Program',
    organization: 'Girl Guide Association of Cambodia · 2022',
    description:
      'Participated in an international camping program in Malaysia, gaining knowledge about digital safety and wildlife while building connections and friendships with participants from different countries.',
  },
];

export default function Achievements() {
  return (
    <section
      aria-labelledby="achievements-title"
      className="scroll-mt-20 border-b border-[#dfc9a8] py-6 sm:py-7"
      id="achievements"
    >
      <h2
        className="mb-5 font-serif text-3xl font-semibold tracking-tight sm:text-4xl"
        id="achievements-title"
      >
        Achievements
      </h2>

      <div className="grid gap-3.5 md:grid-cols-2 md:gap-4">
        {achievements.map((achievement) => (
          <article
            className="flex gap-3 rounded-xl bg-[#fffaf1] p-4 motion-safe:transition-[transform,box-shadow] motion-safe:duration-300 motion-safe:hover:-translate-y-1 motion-safe:hover:shadow-md sm:gap-4 sm:p-5"
            key={achievement.title}
          >
            <span
              aria-hidden="true"
              className="flex size-9 shrink-0 items-center justify-center rounded-full bg-[#f5e5d4] text-lg"
            >
              <achievement.icon
                className="size-4 text-[#bd5434]"
                strokeWidth={1.8}
              />
            </span>
            <div>
              <h3 className="text-sm font-semibold">{achievement.title}</h3>
              <p className="mt-1 text-xs text-[#725d4b]">
                {achievement.organization}
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-[#725d4b]">
                {achievement.description}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
