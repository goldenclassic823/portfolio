export interface Project {
  id: string
  title: string
  description: string
  longDescription: string
  stack: string[]
  features: string[]
  challenges: string[]
  links: { github: string; live: string }
  year: string
}

export const projects: Project[] = [
  {
    id: "e-commerce-api",
    title: "E-Commerce API",
    description:
      "A RESTful API built with NestJS and PostgreSQL, featuring authentication, product management, and order processing.",
    longDescription:
      "A production-grade RESTful e-commerce backend built with NestJS and PostgreSQL. The API supports full CRUD operations for products, categories, and inventory, alongside user authentication with JWT tokens, role-based access control, and secure payment processing integration. The system handles thousands of concurrent requests with optimized database queries and Redis caching.",
    stack: ["NestJS", "PostgreSQL", "TypeORM", "JWT", "Redis", "Docker"],
    features: [
      "JWT-based authentication with refresh tokens",
      "Product catalog with search, filter, and pagination",
      "Shopping cart and order management workflow",
      "Role-based access control (admin, seller, customer)",
      "Stripe payment gateway integration",
      "Redis caching for high-traffic endpoints",
      "Automated CI/CD pipeline with Docker and GitHub Actions",
      "Comprehensive API documentation with Swagger",
    ],
    challenges: [
      "Optimizing database queries to handle 10k+ concurrent product searches",
      "Implementing atomic inventory updates to prevent overselling",
      "Designing a scalable order state machine for complex workflows",
    ],
    links: { github: "https://github.com/goldenclassic823", live: "#" },
    year: "2024",
  },
  {
    id: "task-manager",
    title: "Task Manager",
    description:
      "A full-stack task management app with drag-and-drop boards, real-time updates, and team collaboration features.",
    longDescription:
      "A full-stack project management application inspired by Trello and Notion. Built with Next.js and Prisma, it features drag-and-drop Kanban boards, real-time collaboration via WebSockets, and a rich text editor for task descriptions. The app supports team workspaces, file attachments, activity logs, and customizable workflows.",
    stack: ["Next.js", "TypeScript", "Prisma", "PostgreSQL", "Tailwind CSS"],
    features: [
      "Drag-and-drop Kanban boards with custom columns",
      "Real-time updates across team members using WebSockets",
      "Rich text editor for task descriptions and comments",
      "Team workspaces with invitation system",
      "File attachments and image previews",
      "Activity log and change history tracking",
      "Dark mode and customizable themes",
      "Responsive design for mobile and desktop",
    ],
    challenges: [
      "Building a smooth drag-and-drop experience that works on mobile",
      "Managing optimistic updates with real-time conflict resolution",
      "Designing a permission system for multi-team workspaces",
    ],
    links: { github: "https://github.com/goldenclassic823", live: "#" },
    year: "2024",
  },
  {
    id: "weather-dashboard",
    title: "Weather Dashboard",
    description:
      "A real-time weather dashboard that displays forecasts, historical data, and interactive charts using a third-party API.",
    longDescription:
      "An interactive weather dashboard that consumes the OpenWeatherMap API to display current conditions, 7-day forecasts, and historical weather trends. The dashboard features interactive charts built with Chart.js, location-based weather using geolocation, and saved favorite cities. Users can compare weather across multiple locations simultaneously.",
    stack: ["React", "TypeScript", "Tailwind CSS", "Chart.js"],
    features: [
      "Real-time current weather and 7-day forecast",
      "Interactive charts for temperature, humidity, and wind trends",
      "Geolocation-based weather detection",
      "Save and compare multiple cities",
      "Hourly breakdown with animated weather icons",
      "Air quality index and UV index data",
      "Historical weather data comparison",
      "Offline mode with cached weather data",
    ],
    challenges: [
      "Handling API rate limits while maintaining real-time feel",
      "Designing responsive charts that work across all screen sizes",
      "Managing complex state with multiple city comparisons",
    ],
    links: { github: "https://github.com/goldenclassic823", live: "#" },
    year: "2023",
  },
]
