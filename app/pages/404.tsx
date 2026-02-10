import { Link } from "react-router";

export default function NotFound() {
    return (
        <div className="flex min-h-screen items-center justify-center px-4">
            <main className="mx-auto w-full max-w-2xl rounded-3xl border border-border bg-surface/90 p-12 text-center shadow-lg">
                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-secondary">
                    Error
                </p>
                <h1 className="mt-6 font-serif text-6xl font-semibold text-foreground">404</h1>
                <p className="mt-4 text-lg text-muted-foreground">
                    La pagina que buscas no existe o se ha movido.
                </p>
                <Link
                    to="/"
                    className="mt-8 inline-flex items-center justify-center rounded-full border border-foreground px-6 py-3 text-xs font-semibold uppercase tracking-[0.28em] text-foreground transition-colors hover:bg-foreground hover:text-background"
                >
                    Volver al inicio
                </Link>
            </main>
        </div>
    );
}
