import profileImage from '../assets/profile.png';

export default function Hero() {
  return (
    <section
      aria-labelledby="hero-title"
      className="grid min-h-[calc(100svh-4rem)] flex-1 items-center gap-10 border-b border-[#40362e] py-12 md:grid-cols-[minmax(0,1.55fr)_minmax(260px,0.9fr)] md:gap-12 md:py-7 lg:gap-20"
      id="home"
    >
      <div className="max-w-2xl animate-rise-in">
        <h1
          className="font-serif text-4xl font-medium leading-tight tracking-tight sm:text-5xl lg:text-6xl"
          id="hero-title"
        >
          Hello! I am Sokunkanha
        </h1>
        <p className="mt-4 text-lg font-medium leading-relaxed text-[#f0a27c] sm:text-xl">
          Computer Science Student - Specializing in Software Engineering
        </p>
        <p className="mt-5 max-w-xl text-base leading-[1.5] text-[#d4c8ba]">
          I am a Computer Science student specializing in Software Engineering
          at CADT, and I love building useful web experiences. I learn by
          creating projects with others and sharing what I know through
          teaching. Take a look at what I have been making, and get in touch
          about opportunities to grow and contribute to real-world software.
        </p>
        <div className="mt-9 flex flex-wrap gap-3">
          <a
            className="inline-flex min-h-11 items-center justify-center rounded-md bg-[#e59a74] px-7 font-semibold text-[#201713] transition-colors hover:bg-[#f0ad8e] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f0ad8e]"
            href="#projects"
          >
            View Projects
          </a>
          <a
            className="inline-flex min-h-11 items-center justify-center rounded-md border-2 border-[#b78669] px-7 font-semibold text-[#f3ece2] transition-colors hover:bg-[#302923] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f0ad8e]"
            href="#contact"
          >
            Contact Me
          </a>
        </div>
      </div>

      <img
        alt="Sokunkanha NGET"
        className="mx-auto aspect-square w-full max-w-[350px] animate-rise-in-delayed rounded-2xl object-cover object-bottom drop-shadow-2xl md:mx-0 md:justify-self-end"
        src={profileImage}
      />
    </section>
  );
}
