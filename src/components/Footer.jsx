import { FaGithub, FaLinkedin } from 'react-icons/fa6';

const navigationLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Education', href: '#education' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experiences', href: '#experiences' },
  { label: 'Achievements', href: '#achievements' },
  { label: 'Activities', href: '#activities' },
];

export default function Footer() {
  return (
    <footer className="bg-[#100e0c] px-6 text-[#f3ece2] md:px-10">
      <div className="mx-auto grid w-full max-w-6xl gap-10 py-8 sm:grid-cols-2 lg:grid-cols-[minmax(0,2fr)_minmax(120px,0.7fr)_minmax(120px,0.7fr)] lg:gap-16 lg:py-10">
        <div>
          <a
            className="font-serif text-2xl font-semibold tracking-tight"
            href="#home"
          >
            Sokunkanha Nget
          </a>
          <p className="mt-2 max-w-md text-sm leading-relaxed text-[#c1b2a1]">
            Thank you for taking the time to visit my portfolio. I am always
            interested in learning, exploring new ideas, and collaborating with
            others to build technology solutions. I look forward to connecting
            and creating something valuable together.
          </p>
          <div className="mt-5 flex items-center gap-2">
            <a
              aria-label="LinkedIn profile"
              className="rounded-sm transition-colors hover:text-[#f0a27c] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f3ece2]"
              href="https://www.linkedin.com/in/sokunkanha-nget-767504362"
              rel="noreferrer"
              target="_blank"
            >
              <FaLinkedin aria-hidden="true" size={24} />
            </a>
            <a
              aria-label="GitHub profile"
              className="rounded-sm transition-colors hover:text-[#f0a27c] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f3ece2]"
              href="https://github.com/sokunkanhanget"
              rel="noreferrer"
              target="_blank"
            >
              <FaGithub aria-hidden="true" size={26} />
            </a>
          </div>
        </div>

        <nav aria-label="Footer navigation">
          <h2 className="mb-2 text-sm font-semibold">Navigation</h2>
          <ul className="grid gap-1.5">
            {navigationLinks.map((link) => (
              <li key={link.href}>
                <a
                  className="text-sm text-[#c1b2a1] transition-colors hover:text-[#f3ece2]"
                  href={link.href}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="mb-2 text-sm font-semibold">Connect</h2>
          <ul className="grid gap-1.5 text-sm text-[#c1b2a1]">
            <li>
              <a
                className="transition-colors hover:text-white"
                href="https://www.linkedin.com/in/sokunkanha-nget-767504362"
                rel="noreferrer"
                target="_blank"
              >
                LinkedIn
              </a>
            </li>
            <li>
              <a
                className="transition-colors hover:text-white"
                href="https://github.com/sokunkanhanget"
                rel="noreferrer"
                target="_blank"
              >
                GitHub
              </a>
            </li>
            <li>
              <a
                className="transition-colors hover:text-white"
                href="mailto:ngetsokunkanha1@gmail.com"
              >
                Email
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="mx-auto w-full max-w-6xl border-t border-[#453a31] py-3 text-[10px] text-[#a99b8c]">
        © {new Date().getFullYear()} Sokunkanha Nget. All rights reserved.
      </div>
    </footer>
  );
}