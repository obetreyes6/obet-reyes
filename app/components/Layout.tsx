import { Footer } from '~/components/Footer'
import { Header } from '~/components/Header'

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <div className="fixed inset-0 -z-10">
        <div className="absolute inset-0 bg-background" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(37,99,235,0.08),transparent_55%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(9,9,11,0.06)_1px,transparent_1px),linear-gradient(rgba(9,9,11,0.06)_1px,transparent_1px)] bg-[size:56px_56px] opacity-70" />
      </div>
      <div className="relative flex w-full flex-col">
        <Header />
        <main className="flex-auto text-foreground">{children}</main>
        <Footer />
      </div>
    </>
  )
}
