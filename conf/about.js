// Data for /about/. The intro text itself lives in pages/about.vue.

export default {

  // ── How I work ──────────────────────────────────────────────────────
  // title, icon, text, optional link { label, url }
  workstyle: [
    {
      title: "Measure, then decide",
      icon: "ph:ruler",
      text: "I benchmarked my own search algorithm for the TGM intranet, saw it cross 300 ms at 21 characters and scale linearly with the number of articles, and replaced it. I write CPU and GPU timings into READMEs and stress-test long-running software for days, not minutes.",
      link: { label: "Diploma thesis", url: "/research/#diplomarbeit" },
    },
    {
      title: "Write down the trade-offs",
      icon: "ph:note-pencil",
      text: "Docs should say what doesn't work as clearly as what does: at-least-once delivery, a lost first message, the bugs found along the way. Someone reading a README should be able to trust it.",
      link: { label: "radiodish", url: "/projects/#radiodish" },
    },
    {
      title: "Fix it where it breaks",
      icon: "ph:git-pull-request",
      text: "When the bug is upstream, I send the fix upstream instead of only patching my own copy.",
      link: { label: "Contributions", url: "/projects/#Contributions" },
    },
    {
      title: "Automate the checks",
      icon: "ph:arrows-clockwise",
      text: "Tests and builds run on every push. Tagging a release builds the wheels and publishes them to PyPI through trusted publishing. There are no manual uploads and no \"works on my machine\".",
      link: { label: "polyvec", url: "/projects/#polyvec" },
    },
    {
      title: "Keep the architecture boring",
      icon: "ph:stack",
      text: "Views stay dumb and one model owns the state. When it has to be reliable, I use a functional core with explicit state transitions, as in the seeing app, which follows NASA's Power of 10 rules. I add patterns when they earn their place, not before.",
      link: { label: "Bachelor thesis", url: "/research/#bachelor-thesis" },
    },
    {
      title: "Comfortable in both process worlds",
      icon: "ph:flow-arrow",
      text: "I've delivered under ECSS waterfall, from requirements to validation, and in two-week Scrum and Kanban sprints with Jira. Knowing which one a project needs is part of the job.",
    },
    {
      title: "Learn by building",
      icon: "ph:student",
      text: "For a new language or field, I build something small that runs on day one and climb from there. So far that's been a curses ladder, my first SwiftUI app, and an ML course where I write autograd myself before touching PyTorch.",
      link: { label: "Workbench", url: "/projects/#workbench" },
    },
    {
      title: "AI as a sparring partner",
      icon: "ph:chats-circle",
      text: "I use AI assistants to plan, review and teach me, and I read and understand everything that ships. I also build for agents: homestuck4ai serves a whole webcomic to them as plain HTML.",
      link: { label: "ML from scratch", url: "/projects/#ml-from-scratch" },
    },
  ],

  // ── Experience & education ──────────────────────────────────────────
  // when, title, org, bullets[], tags[], links[{ label, url }]
  experience: [
    {
      when: "02/2024 – 01/2025",
      title: "Junior Software Developer · Embedded Software Engineer",
      org: "qtlabs – Quantum Technology Laboratories GmbH, Vienna",
      note: "Internship incl. bachelor thesis 02–05/2024, then part-time developer",
      bullets: [
        "QKDSat (ESA ARTES, consortium with Honeywell UK, Redwire and British Telecom): embedded software for the pointing, acquisition and tracking (PAT) staging system, from requirements to validation under ECSS-Q-ST-60-02C.",
        "NASA Psyche / DSOC: ground-station software with single-photon-level signal processing for the first laser-based deep-space communication demonstration.",
        "Operated and remotely monitored quantum link stations, and built responsive operator interfaces in C++ and Qt.",
        "Bachelor thesis: an embedded image-processing pipeline that finds the beam's hotspot at typically 1,000–5,000 frames per second. It is accurate enough to set up and hold a 14 km free-space quantum link, and was delivered as a working system to the University of Barcelona.",
      ],
      tags: ["C / C++", "Qt", "Embedded Python", "CMake", "TDD", "Elixir / BEAM", "ECSS"],
      links: [{ label: "Bachelor thesis", url: "/research/#bachelor-thesis" }],
    },
    {
      when: "09/2021 – 07/2022",
      title: "Voluntary social year (full-time)",
      org: "Caritas Austria, Vienna",
      bullets: ["Supported elderly care during the COVID-19 pandemic."],
    },
    {
      when: "08/2019, 07/2020",
      title: "Two internships, Cross Media Services",
      org: "Austrian Parliament Administration (Parlamentsdirektion), Vienna",
      bullets: ["Web accessibility and Open Government Data under EU requirements, web content in TYPO3."],
      tags: ["TYPO3", "Accessibility", "Open data"],
    },
    {
      when: "2014 – 2022",
      title: "Volunteer",
      org: "Pfadfinder und Pfadfinderinnen Österreichs (Austrian Scouts)",
    },
  ],

  education: [
    {
      when: "2024 – 2025",
      title: "MSc Quantum Engineering",
      org: "FH Technikum Wien",
      note: "One semester, not completed",
    },
    {
      when: "2022 – 2024",
      title: "BSc Computer Science, with distinction",
      org: "FH Technikum Wien · Bachelor of Science in Engineering, 180 ECTS",
      bullets: [
        "Focus on software engineering, distributed systems, microservice architecture, requirements engineering and software quality management.",
        "Quantum security specialisation: quantum cryptography, post-quantum cryptography, quantum computing and communication.",
        "Team projects in two-week sprints (Scrum / Kanban, Jira): PawPassport, where I built the NFC reader in the web frontend, and a hiking route planner as a microservice pipeline (Spring Boot, RabbitMQ, MinIO, PostgreSQL, OpenStreetMap data).",
        "Bachelor thesis graded 1 (Sehr gut).",
      ],
      tags: ["Java", "Spring Boot", "React", "PostgreSQL", "Docker", "RabbitMQ"],
      links: [
        { label: "Bachelor thesis", url: "/research/#bachelor-thesis" },
        { label: "PawPassport", url: "/projects/#pawpassport" },
      ],
    },
    {
      when: "2016 – 2021",
      title: "HTL for Information Technology, Matura",
      org: "TGM Wien · specialisation in cybersecurity",
      bullets: [
        "IT security, networking, distributed systems, operating systems and virtualisation, project and quality management.",
        "Diploma project: rebuilt the school intranet with my team. I was responsible for its search.",
        "Escape the Dark: NFC positioning for a commercial escape room on ARM microcontrollers (Arduino, Raspberry Pi) over CAN, UART and I2C.",
        "Robotics club, competed at ECER 2019 in Malta.",
      ],
      links: [{ label: "Diploma thesis", url: "/research/#diplomarbeit" }],
    },
  ],

  // ── Skills ──────────────────────────────────────────────────────────
  // Rendered with the same list blocks as the pronouns on the home page.
  skills: {
    "Languages": ["Java", "Python", "C / C++", "TypeScript / JavaScript", "SQL", "C#", "Elixir", "Rust (basics)"],
    "Backend & data": ["Spring Boot, Hibernate", "REST / OpenAPI", "Node.js, Express", "RabbitMQ, MinIO", "PostgreSQL, SQLite, MongoDB", "asyncio, UDP networking"],
    "Frontend & UI": ["Vue, Nuxt", "React, Next.js", "Angular", "Tailwind CSS", "Qt (C++), PyQt", "SwiftUI (learning)"],
    "Embedded & measurement": ["ARM microcontrollers", "CAN, UART, I2C", "CMake, TDD for embedded", "Real-time image processing", "Signal processing", "Pointing, acquisition, tracking"],
    "AI & scientific": ["On-device OCR and LLMs", "OpenCV, ONNX, PaddleOCR", "NumPy, SciPy, Matplotlib", "PyTorch (learning)"],
    "Quantum & security": ["QKD, free-space optics", "Quantum & post-quantum crypto", "Qiskit, D-Wave Ocean", "IT security"],
    "Tools": ["Linux, macOS, Windows + WSL", "Git, GitHub Actions", "Docker, Podman", "uv, pnpm", "WebStorm, Xcode", "Valgrind, pytest"],
    "Process": ["Requirements engineering", "ECSS, waterfall", "Scrum, Kanban, Jira", "Test-driven development", "Reviews via pull requests"],
  },

  // ── Contact ─────────────────────────────────────────────────────────
  // Rendered with the same cards as the socials on the home page.
  contact: [
    {
      platform: "email",
      name: "Email",
      // Switch to contact@pow.gay once mail on the domain works
      user: "realleazeilinger@gmail.com",
      link: "mailto:realleazeilinger@gmail.com",
      icon: "ph:envelope-simple",
    },
    {
      platform: "linkedin",
      name: "LinkedIn",
      user: "lea-zeilinger",
      link: "https://www.linkedin.com/in/lea-zeilinger",
      icon: "fa6-brands:linkedin",
    },
    {
      platform: "github",
      name: "GitHub",
      user: "@pow4you",
      link: "https://github.com/pow4you",
      icon: "fa6-brands:github",
    },
  ],
};
