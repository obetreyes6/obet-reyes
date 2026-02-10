import { useParams } from "react-router";
import { Container } from "~/components/Container";

// Using eager loading for simplicity to access frontmatter immediately.
// For a larger blog, we might split this into a lazy load for content and eager for metadata.
const articles = import.meta.glob<{ default: React.ComponentType, frontmatter: { title: string, date: string } }>('../content/*.mdx', { eager: true });

export default function Article() {
    const { slug } = useParams();
    const path = `../content/${slug}.mdx`;
    const article = articles[path];

    if (!article) {
        return (
            <Container className="mt-16 sm:mt-32">
                <h1 className="text-2xl font-semibold text-primary">Articulo no encontrado</h1>
            </Container>
        );
    }

    const Component = article.default;
    const { title, date } = article.frontmatter;

    return (
        <Container className="mt-16 sm:mt-28">
            <div className="xl:relative">
                <div className="mx-auto max-w-2xl">
                    <header className="flex flex-col">
                       
                        <h1 className="mt-6 font-serif text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
                            {title}
                        </h1>
                        <time
                            dateTime={date}
                            className="order-first flex items-center text-xs font-semibold uppercase tracking-[0.24em] text-secondary"
                        >
                            <span className="h-4 w-0.5 rounded-full bg-border" />
                            <span className="ml-3">
                                {new Date(date).toLocaleDateString('es-MX', {
                                    year: 'numeric',
                                    month: 'long',
                                    day: 'numeric'
                                })}
                            </span>
                        </time>
                    </header>
                    <div className="mt-10 prose prose-lg">
                        <Component />
                    </div>
                </div>
            </div>
        </Container>
    );
}
