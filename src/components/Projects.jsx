import angketLogo from '../assets/AngketLogo.png';
import aukasLogo from '../assets/AukasLogo.png';
import unimartLogo from '../assets/UnimartLogo.png';

const projects = [
  {
    name: 'Aukas',
    image: aukasLogo,
    description:
      'A web-based platform that connects users with various opportunities, such as jobs, internships, and scholarships. Organizations can publish opportunities, while users can browse, discover, and apply for opportunities that match their interests.',
  },
  {
    name: 'Angket',
    image: angketLogo,
    description:
      'A web-based platform that helps users learn about different types of scams, understand how to prevent them, and report their scam experiences. It also includes a Telegram Bot that allows users to send or forward suspicious messages for scam detection. The bot analyzes the messages and provides a risk percentage, reasons behind the result, and recommended actions. Users can also enable real-time scam detection through chat automation.',
  },
  {
    name: 'Unimart',
    image: unimartLogo,
    description:
      'A frontend web project that displays a variety of products, allowing users to browse product listings and explore detailed information, including descriptions, images, and other key features.',
  },
];

export default function Projects() {
  return (
    <section
      aria-labelledby="projects-title"
      className="scroll-mt-20 border-b border-[#dfc9a8] py-6 sm:py-7"
      id="projects"
    >
      <h2
        className="mb-5 font-serif text-3xl font-semibold tracking-tight sm:text-4xl"
        id="projects-title"
      >
        Projects
      </h2>

      <div className="grid items-stretch gap-5 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => (
          <article
            className="overflow-hidden rounded-xl bg-[#fffaf1] motion-safe:transition-[transform,box-shadow] motion-safe:duration-300 motion-safe:hover:-translate-y-1 motion-safe:hover:shadow-md"
            key={project.name}
          >
            <div className="flex h-36 items-center justify-center bg-[#eee5d8] p-5">
              <img
                alt={`${project.name} logo`}
                className="max-h-full max-w-[75%] object-contain mix-blend-multiply"
                src={project.image}
              />
            </div>
            <div className="p-5">
              <h3 className="font-semibold">{project.name}</h3>
              <p className="mt-1 text-sm leading-relaxed text-[#725d4b]">
                {project.description}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
