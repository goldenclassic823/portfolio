export interface Experience {
  id: string
  title: string
  company: string
  period: string
  description: string
  highlights: string[]
}

export const experiences: Experience[] = [
  {
    id: "software-engineer",
    title: "Software Engineer",
    company: "Tech Company",
    period: "2024 — Present",
    description: "Building and maintaining full-stack applications used by thousands of users.",
    highlights: [
      "Architected microservices backend reducing API response times by 40%",
      "Led migration from REST to GraphQL, improving data fetching efficiency",
      "Mentored 3 junior developers through code reviews and pair programming",
    ],
  },
  {
    id: "full-stack-developer",
    title: "Full-Stack Developer",
    company: "Digital Agency",
    period: "2022 — 2024",
    description: "Developed client-facing web applications with modern tech stacks.",
    highlights: [
      "Delivered 10+ client projects on time using Next.js and NestJS",
      "Built reusable component library reducing development time by 30%",
      "Implemented CI/CD pipelines with Docker and GitHub Actions",
    ],
  },
  {
    id: "junior-developer",
    title: "Junior Developer",
    company: "Startup Co.",
    period: "2021 — 2022",
    description: "Contributed to early-stage product development and feature implementation.",
    highlights: [
      "Developed RESTful APIs with Node.js and PostgreSQL",
      "Built interactive dashboards with React and Chart.js",
      "Wrote comprehensive unit and integration tests",
    ],
  },
]
