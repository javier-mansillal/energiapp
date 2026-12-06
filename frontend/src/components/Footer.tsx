import { Link } from 'react-router'

export default function Footer() {
  return (
    <footer className="py-8 px-6 border-t border-border/40 text-center text-sm text-muted-foreground">
      <div className="flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-4">
        <p>
          © {new Date().getFullYear()} Energiapp — Todos los derechos reservados.
        </p>
        <span className="hidden sm:inline text-border" aria-hidden="true">
          ·
        </span>
        <Link
          to="/privacy"
          className="hover:text-amber-400 underline-offset-4 hover:underline transition-colors"
        >
          Política de Privacidad
        </Link>
      </div>
    </footer>
  )
}
