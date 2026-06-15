export default function About() {
  return (
    <section
      id="about"
      className="mb-16 scroll-mt-16 md:mb-24 lg:mb-36 lg:scroll-mt-24"
      aria-label="About me"
    >
      <div className="sticky top-0 z-20 -mx-6 mb-4 w-screen bg-navy/75 px-6 py-5 backdrop-blur-sm lg:sr-only lg:relative lg:top-auto lg:mx-auto lg:w-full lg:px-0 lg:py-0 lg:opacity-0">
        <h2 className="text-sm font-bold uppercase tracking-widest text-lightest-slate lg:sr-only">
          About
        </h2>
      </div>

      <div className="space-y-4 text-light-slate">
        <p>
          I&apos;m a senior Android engineer with 10+ years of experience building large-scale,
          real-time consumer mobile platforms. I specialize in mobile architecture and
          real-time systems — most recently at{" "}
          <a
            href="https://www.careem.com"
            className="font-medium text-lightest-slate hover:text-accent focus-visible:text-accent"
            target="_blank"
            rel="noreferrer noopener"
          >
            Careem
          </a>
          , where I&apos;ve been a core engineer on the Captain app, leading high-impact features
          and authoring RFCs that set technical direction across Android and backend teams.
        </p>
        <p>
          I enjoy working at the intersection of architecture and product — designing reusable,
          modular systems and leading cross-functional teams from design through delivery. Prior
          to Careem, I spent three years as a core engineer on the{" "}
          <a
            href="https://www.gojek.com"
            className="font-medium text-lightest-slate hover:text-accent focus-visible:text-accent"
            target="_blank"
            rel="noreferrer noopener"
          >
            GoJek
          </a>{" "}
          Driver app, where I also owned CI health and test coverage improvements across the team.
        </p>
        <p>
          In my spare time, I maintain{" "}
          <a
            href="https://github.com/tittojose/timerangepicker-library"
            className="font-medium text-lightest-slate hover:text-accent focus-visible:text-accent"
            target="_blank"
            rel="noreferrer noopener"
          >
            Android Time Range Picker
          </a>
          , an open-source library with 400+ GitHub stars.
        </p>
      </div>
    </section>
  );
}
