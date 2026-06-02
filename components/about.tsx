export default function About() {
  return (
    <section
      id="about"
      className="mx-auto flex max-w-3xl flex-col items-center px-6 py-32 text-center"
    >
      <h2 className="mb-8 text-3xl font-bold">About</h2>
      <p className="text-lg leading-relaxed text-muted-foreground">
        I'm a software engineer passionate about crafting clean, scalable
        applications. I specialize in the TypeScript ecosystem — from
        <span className="font-medium text-foreground"> NestJS </span>
        backends to
        <span className="font-medium text-foreground"> Next.js </span>
        frontends — with
        <span className="font-medium text-foreground"> PostgreSQL </span>
        as my go-to database. I love turning complex problems into simple,
        elegant solutions.
      </p>
    </section>
  )
}
