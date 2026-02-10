import { Link, useSearchParams } from "react-router";
import { useMemo } from "react";
import type { ChangeEvent } from "react";

import { Container } from "~/components/Container";
import { Button } from "~/components/Button";

import type { Route } from "./+types/home";
import { sendEmail } from "~/services/mail";

export function meta({ }: Route.MetaArgs) {
  return [
    { title: "Obet Reyes - Desarrollador y Consultor de Software" },
    {
      name: "description",
      content:
        "obet reyes blog",
    },
    {
      name: "keywords",
      content:
        "obet reyes blog",
    },
    { name: "author", content: "Obet Reyes" },
    { name: "robots", content: "index, follow" },
    { name: "viewport", content: "width=device-width, initial-scale=1" },

    // Open Graph tags for social media
    {
      property: "og:title",
      content: "Obet Reyes - Desarrollador y Consultor de Software",
    },
    {
      property: "og:description",
      content:
        "obet reyes blog",
    },
    { property: "og:type", content: "website" },
    { property: "og:url", content: "https://tu-dominio.com" },
    { property: "og:image", content: "https://tu-dominio.com/og-image.jpg" },
    { property: "og:locale", content: "es_MX" },
    { property: "og:site_name", content: "Obet Reyes Portfolio" },

    // Twitter Card tags
    { name: "twitter:card", content: "summary_large_image" },
    {
      name: "twitter:title",
      content: "Obet Reyes - Desarrollador y Consultor de Software",
    },
    {
      name: "twitter:description",
      content:
        "obet reyes blog",
    },
    {
      name: "twitter:image",
      content: "https://tu-dominio.com/twitter-image.jpg",
    },

    // Additional SEO tags
    { name: "geo.region", content: "MX-BCS" },
    { name: "geo.placename", content: "Baja California Sur" },
    { name: "geo.position", content: "24.1426;-110.3128" },
    { name: "ICBM", content: "24.1426, -110.3128" },

    // Language and canonical
    { httpEquiv: "content-language", content: "es-MX" },
    { rel: "canonical", href: "https://tu-dominio.com" },
  ];
}

interface Article {
  slug: string;
  frontmatter: {
    title: string;
    date: string;
    description?: string;
  };
}

function getArticles(): Article[] {
  const modules = import.meta.glob<{ frontmatter: Article['frontmatter'] }>("../content/*.mdx", { eager: true });
  const articles = Object.entries(modules).map(([path, mod]) => {
    const slug = path.split("/").pop()?.replace(".mdx", "") || "";
    return {
      slug,
      frontmatter: mod.frontmatter,
    };
  });
  return articles.sort((a, b) => new Date(b.frontmatter.date).getTime() - new Date(a.frontmatter.date).getTime());
}

export async function action({ request }: Route.ActionArgs) {
  let formData = await request.formData();
  let fromEmail = formData.get("email");
  if (!fromEmail || fromEmail.toString().trim() === "") {
    return { ok: false, error: "el correo no es valido" };
  }
  let subjectEmail = formData.get("subject");
  if (!subjectEmail || subjectEmail.toString().trim() === "") {
    return { ok: false, error: "el asunto no es valido" };
  }
  let emailContent = formData.get("emailContent");
  if (!emailContent || emailContent.toString().trim() === "") {
    return { ok: false, error: "el contenido no es valido" };
  }
  await sendEmail(
    fromEmail.toString(),
    subjectEmail.toString(),
    emailContent.toString()
  );

  return { ok: true, data: "se ha enviado el correo" };
}

export default function Home() {
  const [searchParams, setSearchParams] = useSearchParams();
  const articles = getArticles();

  const query = searchParams.get("q") || "";
  const page = Number(searchParams.get("page") || "1");
  const sort = searchParams.get("sort") || "recent";
  const pageSize = 5;

  const filteredArticles = useMemo(() => {
    const lowerQuery = query.toLowerCase();
    const filtered = articles.filter((article) => {
      return (
        article.frontmatter.title.toLowerCase().includes(lowerQuery) ||
        (article.frontmatter.description && article.frontmatter.description.toLowerCase().includes(lowerQuery))
      );
    });

    return [...filtered].sort((a, b) => {
      const dateA = new Date(a.frontmatter.date).getTime();
      const dateB = new Date(b.frontmatter.date).getTime();
      return sort === "recent" ? dateB - dateA : dateA - dateB;
    });
  }, [articles, query, sort]);

  const totalPages = Math.ceil(filteredArticles.length / pageSize);
  const paginatedArticles = filteredArticles.slice(
    (page - 1) * pageSize,
    page * pageSize
  );

  const handleSearch = (e: ChangeEvent<HTMLInputElement>) => {
    const newQuery = e.target.value;
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev);
      if (newQuery) {
        next.set("q", newQuery);
      } else {
        next.delete("q");
      }
      next.set("page", "1");
      return next;
    }, { replace: true, preventScrollReset: true });
  };

  const setSortValue = (newSort: string) => {
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev);
      next.set("sort", newSort);
      next.set("page", "1");
      return next;
    }, { replace: true, preventScrollReset: true });
  };

  const handlePageChange = (newPage: number) => {
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev);
      next.set("page", String(newPage));
      return next;
    }, { replace: true, preventScrollReset: true });
  };

  return (
    <>
      <Container className="pt-16 sm:pt-24" id="about">
        <div className="grid items-start gap-12 lg:grid-cols-[minmax(0,1fr)_320px]">
          <div>
           
            <h1 className="mt-4 font-serif text-5xl font-semibold tracking-tight text-foreground sm:text-6xl">
              Obet Reyes
            </h1>
            <p className="mt-6 max-w-2xl text-lg text-muted-foreground">
            aqui escribo de vez en cuando sobre tecnologia, software y otros temas relacionados.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Button to="/contact">Contactar</Button>
              <Button variant="secondary" to="/#articles">
                Ver articulos
              </Button>
            </div>
           
          </div>
          <div className="rounded-3xl border border-border bg-surface/90 p-6 shadow-sm">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-secondary">
              Enfoque actual
            </p>
            <h2 className="mt-4 text-xl font-semibold text-foreground">
Arquitectura de plataformas con IA como núcleo          
  </h2>
            <p className="mt-4 text-sm text-muted-foreground">
              actualmente me enfoco en diseñar y construir plataformas de software que integren capacidades de inteligencia artificial para mejorar la capacidad operativa de las organizaciones.
            </p>
            <ul className="mt-6 space-y-3 text-sm text-muted-foreground">
              <li className="flex items-center justify-between border-b border-border pb-3">
                <span>Agentes</span>
                <span className="text-secondary">Sistemas autónomos  </span>
              </li>
              <li className="flex items-center justify-between border-b border-border pb-3">
                <span>RAG</span>
                <span className="text-secondary">Arquitectura de datos </span>
              </li>
              <li className="flex items-center justify-between">
                <span>Software</span>
                <span className="text-secondary">Implementacion del producto</span>
              </li>
            </ul>
          </div>
        </div>
      </Container>

      <Container className="mt-20" id="articles">
        <div className="flex flex-col gap-8">
       <div>
             
              <h2 className="mt-3 font-serif text-3xl font-semibold text-foreground sm:text-4xl">
                Articulos recientes
              </h2>
            </div>
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
      
            <div className="flex flex-col gap-3 sm:flex-row flex-1">
              <div className="relative flex-1">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <svg className="h-4 w-4 text-secondary" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clipRule="evenodd" />
                  </svg>
                </div>
                <input
                  type="text"
                  placeholder="Buscar articulos"
                  value={query}
                  onChange={handleSearch}
                  className="w-full rounded-full border border-border bg-surface px-10 py-3 text-sm text-foreground shadow-sm focus:outline-none focus:ring-2 focus:ring-accent/30"
                />
              </div>
              <div className="flex items-center rounded-full border border-border bg-surface p-1 shadow-sm">
                <button
                  type="button"
                  onClick={() => setSortValue("recent")}
                  className={`rounded-full px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.22em] transition-colors sm:px-4 sm:py-2 ${
                    sort === "recent"
                      ? "bg-accent text-primary-foreground"
                      : "text-secondary hover:text-primary"
                  }`}
                >
                  Mas recientes
                </button>
                <button
                  type="button"
                  onClick={() => setSortValue("oldest")}
                  className={`rounded-full px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.22em] transition-colors sm:px-4 sm:py-2 ${
                    sort === "oldest"
                      ? "bg-accent text-primary-foreground"
                      : "text-secondary hover:text-primary"
                  }`}
                >
                  Mas antiguos
                </button>
              </div>
            </div>
          </div>

          <div className="grid gap-10">
            {paginatedArticles.length > 0 ? (
              paginatedArticles.map((article) => (
                <article key={article.slug} className="group grid gap-4 border-b border-border pb-8 md:grid-cols-[minmax(0,1fr)_200px]">
                  <div className="flex flex-col">
                    <h3 className="text-2xl font-semibold text-primary">
                      <Link to={`/articles/${article.slug}`} className="transition-colors group-hover:text-accent">
                        {article.frontmatter.title}
                      </Link>
                    </h3>
                    <p className="mt-3 text-sm text-muted-foreground">
                      {article.frontmatter.description}
                    </p>
                    <Link to={`/articles/${article.slug}`} className="transition-colors group-hover:text-accent">
                    <span className="mt-6 text-xs font-semibold uppercase tracking-[0.28em] text-secondary transition-colors group-hover:text-accent ">
                      Leer articulo
                    </span>
                    </Link>
                  </div>
                  <time
                    className="text-xs font-semibold uppercase tracking-[0.24em] text-secondary"
                    dateTime={article.frontmatter.date}
                  >
                    {new Date(article.frontmatter.date).toLocaleDateString("es-MX", {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })}
                  </time>
                </article>
              ))
            ) : (
              <p className="text-muted-foreground">No se encontraron articulos.</p>
            )}
          </div>

          {totalPages > 1 && (
            <div className="mt-6 flex flex-wrap justify-center gap-2">
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((pageNumber) => (
                <button
                  key={pageNumber}
                  onClick={() => handlePageChange(pageNumber)}
                  className={`rounded-full border px-4 py-2 text-xs font-semibold uppercase tracking-[0.24em] ${
                    page === pageNumber
                      ? "border-foreground bg-foreground text-background"
                      : "border-border bg-surface text-secondary hover:text-foreground"
                  } transition-colors`}
                >
                  {pageNumber}
                </button>
              ))}
            </div>
          )}
        </div>
      </Container>
    </>
  );
}
