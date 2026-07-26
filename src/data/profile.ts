import { Profile } from "@/types/profile";

export const profile: Profile = {
  name: "Vu Manh Cuong",
  role: "Software Engineer",
  location: "Tu Liem, Hanoi, Vietnam",
  intro:
    "I build backend-heavy products with real-time interactions, AI-assisted moderation, and pragmatic cloud delivery.",
  narrative:
    "IT graduate with hands-on experience across Spring Boot backends, mobile apps, and production-minded web systems. My strongest work sits at the intersection of platform engineering, real-time communication, and applied AI, where product speed and system clarity matter as much as feature delivery.",
  quickFacts: [
    "B.Sc. Information Technology",
    "GPA 3.2 / 4.0",
    "Java Spring Boot",
    "Real-time systems",
    "AI integration",
    "Mobile development",
  ],
  contact: [
    {
      label: "Email",
      value: "cuongazioi@gmail.com",
      href: "mailto:cuongazioi@gmail.com",
      copyValue: "cuongazioi@gmail.com",
    },
    {
      label: "Phone",
      value: "0354 753 312",
      href: "tel:+84354753312",
      copyValue: "0354753312",
    },
    {
      label: "Website",
      value: "cuongtay.me",
      href: "https://cuongtay.me",
    },
    {
      label: "GitHub",
      value: "github.com/cuong-tay",
      href: "https://github.com/cuong-tay",
    },
  ],
  experience: [
    {
      company: "Viettel Software",
      role: "Backend Developer",
      period: "Jun 2026 - Present",
      summary:
        "Developing scalable Spring Boot microservices and event-driven backend workflows for high-throughput systems.",
      bullets: [
        "Designed and developed scalable microservices and RESTful APIs with Java Spring Boot.",
        "Integrated Apache Kafka for asynchronous, event-driven communication between services.",
        "Implemented optimized CRUD operations and database management for high-throughput data workflows.",
        "Collaborated with cross-functional teams to debug multi-service workflows and improve system performance.",
      ],
    },
    {
      company: "GM Solutions Joint Stock Company",
      role: "Intern Backend Developer",
      period: "Feb 2026 - May 2026",
      summary:
        "Built core backend capabilities for a furniture commerce and management platform with a focus on reliability, query flexibility, and maintainable architecture.",
      bullets: [
        "Delivered RESTful APIs in Java Spring Boot for product, order, and inventory workflows.",
        "Modeled complex entity relationships with Hibernate and JPA under a clear controller-service-repository structure.",
        "Improved catalog usability through filtering, sorting, and pagination for large product sets.",
      ],
    },
  ],
  education: [
    {
      school: "University of Transport and Communications",
      degree: "B.Sc. in Information Technology",
      period: "2022 - 2026",
      detail: "Graduated with GPA 3.2 / 4.0.",
    },
  ],
  certifications: [
    {
      title: "Google AI Professional Certificate",
      issuer: "Google via Coursera",
      detail: "Credential ID: WUHFEWZ1502A",
      href: "https://coursera.org/verify/professional-cert/WUHFEWZ1502A",
    },
    {
      title: "English B2 Certificate",
      issuer: "University Level",
    },
  ],
  awards: ["3rd Prize in University Scientific Research Competition, 2025"],
  skills: [
    {
      title: "Languages",
      items: ["Java", "Dart", "Python", "C", "C++"],
    },
    {
      title: "Backend",
      items: ["Spring Boot", "RESTful API design", "JWT", "Google OAuth2", "WebSocket / STOMP", "FastAPI", "ASP.NET"],
    },
    {
      title: "Frontend",
      items: ["ReactJS", "SPA architecture", "API integration"],
    },
    {
      title: "Mobile",
      items: ["Android SDK", "Flutter", "XML layouts", "Retrofit", "Volley"],
    },
    {
      title: "Databases",
      items: ["MySQL", "SQL Server", "SQLite", "Oracle", "Redis"],
    },
    {
      title: "Infra & Tools",
      items: ["Docker Compose", "AWS EC2", "Nginx", "Cloudflare R2", "Git", "Postman"],
    },
  ],
  projects: [
    {
      slug: "ai-integrated-livestreaming-platform",
      title: "AI-Integrated Livestreaming Platform",
      period: "2026",
      role: "Full-stack Developer",
      summary:
        "Graduation thesis project for high-concurrency live video distribution with real-time chat, automated moderation, and cost-aware cloud deployment.",
      impact:
        "Combined frontend performance, backend APIs, real-time messaging, and AI filtering into one coherent livestream product.",
      responsibilities: [
        "Built a ReactJS SPA and deployed it on Cloudflare to reduce latency for viewers.",
        "Designed Spring Boot APIs on Java 21 with JWT and Google OAuth2 authentication.",
        "Integrated Cloudflare R2 for media storage and asset delivery.",
        "Implemented real-time chat with WebSockets and STOMP plus AI/NLP moderation for toxic content filtering.",
        "Containerized the system with Docker Compose and deployed infrastructure on AWS EC2 behind Nginx.",
      ],
      highlights: [
        "End-to-end ownership across frontend, backend, storage, and deployment.",
        "Strong evidence of real-time systems thinking and platform tradeoff awareness.",
        "Applied AI where it improved moderation outcomes instead of adding novelty only.",
      ],
      stack: [
        "ReactJS",
        "Java 21",
        "Spring Boot",
        "WebSocket / STOMP",
        "AI / NLP",
        "Cloudflare R2",
        "AWS EC2",
        "Docker",
        "Nginx",
        "MySQL",
        "Redis",
      ],
      links: [{ label: "Live Site", href: "https://cuongtay.me" }],
      featured: true,
    },
    {
      slug: "crypto-trading-web",
      title: "Crypto Trading Web",
      period: "2025 - 2026",
      role: "Full-stack Developer",
      summary:
        "A simulated cryptocurrency exchange that lets users practice real-time trading without depositing real money.",
      impact:
        "Turned live market data into an interactive trading workflow with portfolio tracking and responsive frontend behavior.",
      responsibilities: [
        "Designed RESTful APIs for order processing, asset management, and authentication.",
        "Built a highly interactive ReactJS single-page interface.",
        "Integrated Binance market data for real-time pricing updates.",
      ],
      highlights: [
        "Balanced market data ingestion with clear frontend interactions.",
        "Demonstrated fluency in product workflows beyond CRUD.",
        "Used real-time updates to make the simulation feel operational, not static.",
      ],
      stack: ["ReactJS", "Java Spring Boot", "RESTful API", "WebSocket", "SQL Server"],
      links: [
        {
          label: "GitHub Repository",
          href: "https://github.com/cuong-tay/web-trade-crypto.git",
        },
      ],
      featured: false,
    },
    {
      slug: "smart-home-app",
      title: "Smart Home App",
      period: "2023 - 2025",
      role: "Mobile Developer",
      summary:
        "A native Android application connected to an IoT system for environment monitoring and real-time device control.",
      impact:
        "Translated device data and control flows into a mobile experience that kept interfaces simple for everyday usage.",
      responsibilities: [
        "Designed and implemented Android UI screens with XML layouts.",
        "Built CRUD flows for house and room management.",
        "Connected backend APIs to control devices and update statuses in real time.",
      ],
      highlights: [
        "Shows practical mobile engineering capability, not just web development.",
        "Handled UI, business logic, and backend integration within a team project.",
        "Worked in a domain where responsiveness and state clarity matter to users.",
      ],
      stack: ["Android SDK", "Java", "XML", "Retrofit", "Volley", "Git"],
      links: [
        {
          label: "GitHub Repository",
          href: "https://github.com/cuong-tay/AppSmartHome.git",
        },
      ],
      featured: false,
    },
  ],
};
