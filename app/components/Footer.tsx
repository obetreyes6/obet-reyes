import { Link } from 'react-router'
import { ContainerInner, ContainerOuter } from '~/components/Container'

function NavLink({
  href,
  children,
}: {
  href: string
  children: React.ReactNode
}) {
  return (
    <Link
      to={href}
      className="transition hover:text-primary"
    >
      {children}
    </Link>
  )
}

export function Footer() {
  return (
    <footer className="mt-32 flex-none">
      <ContainerOuter>
        <div className="border-t border-border pt-10 pb-16">
          <ContainerInner>
            <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">
              <div className="flex flex-wrap justify-center gap-x-8 gap-y-2 text-xs font-semibold uppercase tracking-[0.24em] text-secondary">
                <NavLink href="/">Articulos</NavLink>
                <NavLink href="/contact">Contacto</NavLink>
              </div>
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-muted-foreground">
                &copy; {new Date().getFullYear()} Obet Reyes
              </p>
            </div>
          </ContainerInner>
        </div>
      </ContainerOuter>
    </footer>
  )
}
