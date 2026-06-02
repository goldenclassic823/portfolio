import { Mail, ExternalLink, Globe } from "lucide-react"
import { buttonVariants } from "./ui/button"
import { cn } from "@/lib/utils"

const contacts = [
  {
    label: "Email",
    href: "mailto:gracechogwu@gmail.com",
    icon: Mail,
  },
  {
    label: "GitHub",
    href: "https://github.com/goldenclassic823",
    icon: ExternalLink,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/gracechogwu-undefined-87a986279",
    icon: Globe,
  },
]

export default function Contacts() {
  return (
    <section id="contact" className="space-y-6">
      <h2 className="text-3xl font-bold tracking-tight">Contact</h2>
      <p className="text-muted-foreground max-w-prose">
        Feel free to reach out! Whether you have a question, a project idea, or
        just want to connect.
      </p>
      <div className="flex flex-wrap gap-4">
        {contacts.map(({ label, href, icon: Icon }) => (
          <a
            key={label}
            href={href}
            target={href.startsWith("http") ? "_blank" : undefined}
            rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
            className={cn(
              buttonVariants({ variant: "outline", size: "lg" }),
              "gap-2"
            )}
          >
            <Icon className="h-5 w-5" />
            {label}
          </a>
        ))}
      </div>
    </section>
  )
}
