export interface Project {
  title: string
  description: string
  stack: string[]
  links: { github: string; live: string }
}

export const projects: Project[] = [
  {
    title: "E-Commerce API",
    description:
      "A RESTful API built with NestJS and PostgreSQL, featuring authentication, product management, and order processing.",
    stack: ["NestJS", "PostgreSQL", "TypeORM", "JWT"],
    links: { github: "https://github.com/goldenclassic823", live: "#" },
  },
  {
    title: "Task Manager",
    description:
      "A full-stack task management app with drag-and-drop boards, real-time updates, and team collaboration features.",
    stack: ["Next.js", "TypeScript", "Prisma", "PostgreSQL"],
    links: { github: "https://github.com/goldenclassic823", live: "#" },
  },
  {
    title: "Weather Dashboard",
    description:
      "A real-time weather dashboard that displays forecasts, historical data, and interactive charts using a third-party API.",
    stack: ["React", "Tailwind CSS", "Chart.js"],
    links: { github: "https://github.com/goldenclassic823", live: "#" },
  },
]
