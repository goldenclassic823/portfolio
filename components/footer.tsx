export default function Footer() {
  return (
    <footer className="fixed bottom-0 z-50 w-full border-t bg-background/80 px-6 py-8 text-center text-sm text-muted-foreground backdrop-blur-md">
      &copy; {new Date().getFullYear()} Grace. All rights reserved.
    </footer>
  )
}
