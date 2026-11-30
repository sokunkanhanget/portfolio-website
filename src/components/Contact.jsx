const contactLinks = [
  {
    label: 'Email',
    value: 'ngetsokunkanha1@gmail.com',
    href: 'mailto:ngetsokunkanha1@gmail.com',
  },
  {
    label: 'LinkedIn',
    value: 'www.linkedin.com/in/sokunkanha-nget-767504362',
    href: 'https://www.linkedin.com/in/sokunkanha-nget-767504362',
  },
  {
    label: 'GitHub',
    value: 'https://github.com/sokunkanhanget',
    href: 'https://github.com/sokunkanhanget',
  },
];

export default function Contact() {
  return (
    <section
      aria-labelledby="contact-title"
      className="scroll-mt-20 bg-[#211d1a] px-6 py-10 sm:py-12 md:px-10"
      id="contact"
    >
      <div className="mx-auto w-full max-w-6xl">
        <h2
          className="font-serif text-3xl font-semibold tracking-tight sm:text-4xl"
          id="contact-title"
        >
          Get In Touch
        </h2>
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#c1b2a1]">
          I am always open to new opportunities, collaborations, and
          conversations.
          <br className="hidden sm:block" /> Feel free to reach out – I would
          love to connect!
        </p>

        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {contactLinks.map((link) => (
            <a
              className="flex min-h-[72px] flex-col justify-center rounded-xl border border-[#5e4d3e] bg-[#302923] px-5 py-3 transition-colors hover:bg-[#40342b] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f0a27c]"
              href={link.href}
              key={link.label}
              rel={link.label === 'Email' ? undefined : 'noreferrer'}
              target={link.label === 'Email' ? undefined : '_blank'}
            >
              <span className="text-[10px] font-semibold uppercase tracking-wide text-[#e4936f]">
                {link.label}
              </span>
              <span className="mt-1 break-all text-xs leading-relaxed text-[#f3ece2]">
                {link.value}
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
