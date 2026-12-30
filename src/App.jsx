const skills = [
  {
    category: "Core Expertise",
    items: [
      "Apigee X",
      "Apigee Edge",
      "API Management",
      "REST APIs",
      "API Gateway",
      "JavaScript",
      "Python"
    ],
  },
  {
    category: "API Security & Operations",
    items: [
      "OAuth 2.0",
      "API Security",
      "API Policies",
      "API Troubleshooting",
    ],
  },
  {
    category: "Personal Projects & Learning",
    items: [
      "Python",
      "FastAPI",
      "Docker",
      "GitHub Actions",
      "Kubernetes",
      "Git & GitHub",
    ],
  },
];

const projectHighlights = [
  "Developed a Python FastAPI-based Banking REST API",
  "Containerized the application using Docker",
  "Implemented automated CI using GitHub Actions",
  "Published container images to GitHub Container Registry",
  "Deployed the application manually on Kubernetes",
  "Configured readiness and liveness health checks",
  "Demonstrated Kubernetes scaling and rolling updates",
  "Validated application rollback to a previous version",
  "Resolved a Kubernetes CrashLoopBackOff issue",
];

const projectTechnologies = [
  "Python 3.13",
  "FastAPI",
  "Docker",
  "GitHub Actions",
  "GHCR",
  "Kubernetes",
  "REST APIs",
  "Git",
];

function SectionHeading({ label, title, description }) {
  return (
    <div className="mb-12 text-center">
      <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-cyan-400">
        {label}
      </p>

      <h2 className="text-3xl font-bold md:text-4xl">
        {title}
      </h2>

      {description && (
        <p className="mx-auto mt-4 max-w-2xl text-slate-400">
          {description}
        </p>
      )}
    </div>
  );
}

function App() {
  return (
    <div className="min-h-screen bg-slate-950 text-white">

      {/* ================= NAVBAR ================= */}

      <header className="sticky top-0 z-50 border-b border-slate-800 bg-slate-950/95 backdrop-blur">
        <nav className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-5 px-6 py-5 md:px-12">

          <a
            href="#home"
            className="text-2xl font-bold text-cyan-400"
          >
            Saurav.dev
          </a>

          <div className="flex flex-wrap items-center gap-5 text-sm font-medium text-slate-300">

            <a href="#home" className="hover:text-cyan-400">
              Home
            </a>

            <a href="#about" className="hover:text-cyan-400">
              About
            </a>

            <a href="#experience" className="hover:text-cyan-400">
              Experience
            </a>

            <a href="#skills" className="hover:text-cyan-400">
              Skills
            </a>

            <a href="#projects" className="hover:text-cyan-400">
              Projects
            </a>

            <a href="#contact" className="hover:text-cyan-400">
              Contact
            </a>

          </div>
        </nav>
      </header>

      <main>

        {/* ================= HERO ================= */}

        <section
          id="home"
          className="relative scroll-mt-24 overflow-hidden px-6 py-28 text-center md:py-36"
        >

          <div className="pointer-events-none absolute left-1/2 top-10 -z-0 h-72 w-72 -translate-x-1/2 rounded-full bg-cyan-500/10 blur-3xl" />

          <div className="relative mx-auto max-w-5xl">

            <div className="mb-8 inline-flex rounded-full border border-cyan-500/30 bg-cyan-500/10 px-5 py-2 text-sm text-cyan-300">
              Software Engineer at Capgemini
            </div>

            <p className="mb-5 text-lg text-cyan-400">
              Hello, I'm
            </p>

            <h1 className="text-5xl font-extrabold tracking-tight md:text-7xl">
              Saurav{" "}
              <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
                Kumar
              </span>
            </h1>

            <h2 className="mt-7 text-xl font-semibold text-slate-200 md:text-3xl">
              Apigee X Developer
              <span className="mx-3 text-cyan-400">|</span>
              API Management Specialist
            </h2>

            <p className="mx-auto mt-7 max-w-3xl text-base leading-8 text-slate-400 md:text-lg">
              Software Engineer at Capgemini with 5 years
              of professional experience in Apigee X and
              API Management. Passionate about API technologies,
              security, and building reliable solutions.
            </p>

            <p className="mx-auto mt-4 max-w-2xl text-slate-400">
              Currently expanding my development skills through
              Python, FastAPI, Docker, and Kubernetes projects.
            </p>

            <div className="mt-10 flex flex-wrap justify-center gap-4">

              <a
                href="#projects"
                className="rounded-xl bg-cyan-500 px-8 py-4 font-semibold text-slate-950 transition duration-300 hover:-translate-y-1 hover:bg-cyan-400"
              >
                View My Projects
              </a>

              <a
                href="#contact"
                className="rounded-xl border border-cyan-500 px-8 py-4 font-semibold text-cyan-400 transition duration-300 hover:-translate-y-1 hover:bg-slate-900"
              >
                Contact Me
              </a>
              {/* Download Resume Button */}
<a
  href={`${import.meta.env.BASE_URL}Saurav_Kumar_Resume.pdf`}
  download="Saurav_Kumar_Resume.pdf"
  className="rounded-xl border border-purple-500 px-8 py-4 font-semibold text-purple-400 transition duration-300 hover:-translate-y-1 hover:bg-purple-500/10"
>
  📄 Download Resume
</a>

            </div>

            <div className="mt-12 flex flex-wrap justify-center gap-8">

              <div>
                <p className="text-3xl font-bold text-cyan-400">
                  5 Years
                </p>
                <p className="mt-2 text-sm text-slate-400">
                  Apigee X Experience
                </p>
              </div>

              <div className="border-l border-slate-700 pl-8">
                <p className="text-3xl font-bold text-cyan-400">
                  API
                </p>
                <p className="mt-2 text-sm text-slate-400">
                  Management Focus
                </p>
              </div>

              <div className="border-l border-slate-700 pl-8">
                <p className="text-3xl font-bold text-cyan-400">
                  DevOps
                </p>
                <p className="mt-2 text-sm text-slate-400">
                  Personal Projects
                </p>
              </div>

            </div>

          </div>
        </section>

        {/* ================= ABOUT ================= */}

        <section
          id="about"
          className="scroll-mt-24 bg-slate-900/50 px-6 py-24 md:px-16"
        >

          <div className="mx-auto max-w-5xl">

            <SectionHeading
              label="Get To Know Me"
              title="About Me"
              description="My professional background and technical interests"
            />

            <div className="rounded-2xl border border-slate-700 bg-slate-900 p-7 md:p-10">

              <p className="leading-8 text-slate-300">
                I'm Saurav Kumar, currently working as a
                Software Engineer at Capgemini.
                I have 5 years of professional experience
                in Apigee X and API Management.
              </p>

              <p className="mt-5 leading-8 text-slate-400">
                My primary technical focus is API Management
                and Apigee X. I am also continuously
                strengthening my knowledge of API security,
                backend development, and cloud-native technologies.
              </p>

              <p className="mt-5 leading-8 text-slate-400">
                Alongside my professional work, I am learning
                Python through coding practice and personal
                projects. My Banking API DevOps project
                demonstrates hands-on learning with FastAPI,
                Docker, GitHub Actions, and Kubernetes.
              </p>

            </div>
          </div>
        </section>

        {/* ================= EXPERIENCE ================= */}

        <section
          id="experience"
          className="scroll-mt-24 px-6 py-24 md:px-16"
        >

          <div className="mx-auto max-w-5xl">

            <SectionHeading
              label="My Career"
              title="Professional Experience"
              description="5 years of professional experience in Apigee X"
            />

            <div className="relative rounded-2xl border border-slate-700 bg-slate-900 p-7 md:p-10">

              <div className="flex flex-wrap items-start justify-between gap-5">

                <div>

                  <h3 className="text-2xl font-bold">
                    Software Engineer
                  </h3>

                  <p className="mt-2 text-xl font-semibold text-cyan-400">
                    Capgemini
                  </p>

                </div>

                <span className="rounded-full border border-green-500/30 bg-green-500/10 px-4 py-2 text-sm text-green-400">
                  Current Position
                </span>

              </div>

              <div className="mt-8 border-l-2 border-cyan-500 pl-6">

  <h4 className="text-lg font-semibold">
    Apigee X & API Management
  </h4>

  <p className="mt-3 text-sm text-cyan-400">
    Enterprise API Development & Production Support
  </p>

  <ul className="mt-6 space-y-4 text-slate-300">

    <li>
      ✅ Designed, developed, and maintained API proxies
      and shared flows using Apigee.
    </li>

    <li>
      ✅ Implemented API security policies including
      OAuth 2.0, JWT validation, and API key verification.
    </li>

    <li>
      ✅ Configured traffic management policies such as
      Quota and SpikeArrest.
    </li>

    <li>
      ✅ Worked with API caching, request transformations,
      and response handling.
    </li>

    <li>
      ✅ Investigated API errors, authentication failures,
      and latency issues using Apigee Trace and Postman.
    </li>

    <li>
      ✅ Worked with GCP-integrated Apigee environments
      for API proxy configuration and deployment.
    </li>

  </ul>

</div>

              <div className="mt-8">

                <h4 className="mb-4 font-semibold">
                  Core Specialization
                </h4>

                <div className="flex flex-wrap gap-3">

                  {[
                    "Apigee X",
                    "API Management",
                  ].map((skill) => (
                    <span
                      key={skill}
                      className="rounded-lg border border-slate-700 bg-slate-800 px-4 py-2 text-sm text-cyan-300"
                    >
                      {skill}
                    </span>
                  ))}

                </div>

              </div>

              <div className="mt-8 rounded-xl border border-slate-700 bg-slate-950 p-6">

                <h4 className="font-semibold text-cyan-400">
                  Continuous Learning
                </h4>

                <p className="mt-3 leading-7 text-slate-400">
                  Currently building Python development
                  skills through coding practice and
                  personal projects involving FastAPI,
                  Docker, GitHub Actions, and Kubernetes.
                </p>

              </div>

            </div>

          </div>
        </section>

        {/* ================= SKILLS ================= */}

        <section
          id="skills"
          className="scroll-mt-24 bg-slate-900/50 px-6 py-24 md:px-16"
        >

          <div className="mx-auto max-w-6xl">

            <SectionHeading
              label="My Tech Stack"
              title="Technical Skills"
              description="Professional specialization and technologies explored through personal projects"
            />

            <div className="grid gap-6 md:grid-cols-3">

              {skills.map((group) => (

                <div
                  key={group.category}
                  className="rounded-2xl border border-slate-700 bg-slate-900 p-7 transition duration-300 hover:-translate-y-1 hover:border-cyan-500"
                >

                  <h3 className="mb-6 text-xl font-bold text-cyan-400">
                    {group.category}
                  </h3>

                  <div className="flex flex-wrap gap-3">

                    {group.items.map((skill) => (

                      <span
                        key={skill}
                        className="rounded-lg border border-slate-700 bg-slate-800 px-4 py-2 text-sm text-slate-300"
                      >
                        {skill}
                      </span>

                    ))}

                  </div>

                </div>

              ))}

            </div>

          </div>
        </section>

        {/* ================= PROJECTS ================= */}

        <section
          id="projects"
          className="scroll-mt-24 px-6 py-24 md:px-16"
        >

          <div className="mx-auto max-w-6xl">

            <SectionHeading
              label="Featured Work"
              title="My Projects"
              description="Hands-on projects demonstrating API development, automation, and cloud-native technologies"
            />

            <article className="overflow-hidden rounded-2xl border border-slate-700 bg-slate-900">

              <div className="border-b border-slate-700 bg-gradient-to-r from-cyan-950/50 to-blue-950/40 p-7 md:p-10">

                <div className="mb-5 flex flex-wrap gap-3">

                  <span className="rounded-full bg-cyan-500/10 px-4 py-2 text-sm text-cyan-300">
                    API Development
                  </span>

                  <span className="rounded-full bg-blue-500/10 px-4 py-2 text-sm text-blue-300">
                    DevOps
                  </span>

                  <span className="rounded-full bg-green-500/10 px-4 py-2 text-sm text-green-400">
                    Personal Project
                  </span>

                </div>

                <h3 className="text-2xl font-bold md:text-3xl">
                  Banking API DevOps Project
                </h3>

                <p className="mt-5 max-w-4xl leading-8 text-slate-300">
                  Built a Python FastAPI-based Banking REST API
                  and implemented a containerized delivery
                  workflow using Docker, GitHub Actions,
                  GitHub Container Registry, and Kubernetes.
                </p>

                <p className="mt-4 max-w-4xl leading-8 text-slate-400">
                  The project demonstrates automated CI,
                  container image publishing, manual
                  Kubernetes deployment, scaling, health
                  checks, rolling updates, rollback,
                  and troubleshooting.
                </p>

              </div>

              <div className="p-7 md:p-10">

                <h4 className="mb-6 text-xl font-bold">
                  Key Project Highlights
                </h4>

                <div className="grid gap-4 md:grid-cols-2">

                  {projectHighlights.map((highlight) => (

                    <div
                      key={highlight}
                      className="flex items-start gap-3 rounded-xl border border-slate-700 bg-slate-950 p-4"
                    >

                      <span className="text-cyan-400">
                        ✓
                      </span>

                      <p className="text-sm leading-6 text-slate-300">
                        {highlight}
                      </p>

                    </div>

                  ))}

                </div>

                <div className="mt-10">

                  <h4 className="mb-5 text-xl font-bold">
                    Technologies Used
                  </h4>

                  <div className="flex flex-wrap gap-3">

                    {projectTechnologies.map((tech) => (

                      <span
                        key={tech}
                        className="rounded-lg border border-slate-700 bg-slate-800 px-4 py-2 text-sm text-cyan-300"
                      >
                        {tech}
                      </span>

                    ))}

                  </div>

                </div>

                {/* Troubleshooting Case Study */}

                <div className="mt-10 rounded-xl border border-cyan-500/20 bg-cyan-950/20 p-6 md:p-8">

                  <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-cyan-400">
                    Troubleshooting Case Study
                  </p>

                  <h4 className="text-xl font-bold">
                    Kubernetes CrashLoopBackOff Resolution
                  </h4>

                  <p className="mt-4 leading-8 text-slate-300">
                    During a Kubernetes deployment update,
                    a Pod entered CrashLoopBackOff.
                    Investigation revealed that two FastAPI
                    containers were attempting to bind
                    to the same port within one Pod.
                  </p>

                  <p className="mt-4 leading-8 text-slate-400">
                    The duplicate container was removed
                    from the Deployment specification.
                    After applying the correction,
                    the deployment rollout succeeded,
                    both Pods became Ready, and the
                    application health check responded
                    successfully.
                  </p>

                </div>

                {/* Project Limitations */}

                <div className="mt-8 rounded-xl border border-slate-700 bg-slate-950 p-6">

                  <h4 className="font-semibold text-white">
                    Project Scope
                  </h4>

                  <p className="mt-3 leading-7 text-slate-400">
                    This is a personal learning project
                    using synthetic banking data.
                    Kubernetes deployment is currently
                    manual and performed in temporary
                    lab environments. It is not a
                    production banking system.
                  </p>

                </div>

                <div className="mt-10">

                  <a
                    href="https://github.com/Sauravk4699/banking-api-devops"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center rounded-xl bg-cyan-500 px-8 py-4 font-semibold text-slate-950 transition duration-300 hover:-translate-y-1 hover:bg-cyan-400"
                  >
                    View Project on GitHub ↗
                  </a>

                </div>

              </div>

            </article>

          </div>
        </section>

        {/* ================= CONTACT ================= */}

        <section
          id="contact"
          className="scroll-mt-24 bg-slate-900/50 px-6 py-24 text-center"
        >

          <div className="mx-auto max-w-3xl">

            <SectionHeading
              label="Get In Touch"
              title="Let's Work Together"
              description="Interested in discussing API Management, Apigee X, and software engineering opportunities"
            />

            <p className="mx-auto max-w-2xl leading-8 text-slate-400">
              I'm interested in connecting with professionals,
              recruiters, and teams working on API technologies
              and API Management solutions.
            </p>

            <div className="mt-10 flex flex-wrap justify-center gap-4">

              <a
                href="https://github.com/Sauravk4699"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-xl bg-cyan-500 px-8 py-4 font-semibold text-slate-950 transition hover:bg-cyan-400"
              >
                GitHub Profile ↗
              </a>

              {/* LinkedIn Profile */}
<a
  href="https://www.linkedin.com/in/saurav-kumar-982975222/"
  target="_blank"
  rel="noopener noreferrer"
  className="rounded-xl border border-blue-500 px-8 py-4 font-semibold text-blue-400 transition duration-300 hover:-translate-y-1 hover:bg-blue-500/10"
>
  LinkedIn Profile ↗
</a>

              <a
                href="#home"
                className="rounded-xl border border-slate-600 px-8 py-4 font-semibold text-white transition hover:border-cyan-400"
              >
                Back to Top ↑
              </a>

            </div>

          </div>
        </section>

      </main>

      {/* ================= FOOTER ================= */}

      <footer className="border-t border-slate-800 bg-slate-950 px-6 py-8 text-center">

        <p className="text-sm text-slate-400">
          © {new Date().getFullYear()} Saurav Kumar.
          All Rights Reserved.
        </p>

        <p className="mt-2 text-xs text-slate-500">
          Built with React & Tailwind CSS
        </p>

      </footer>

    </div>
  );
}

export default App;