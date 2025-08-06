import { Link, useFetcher } from "react-router";
import clsx from "clsx";

import { Button } from "~/components/Button";
import { Card } from "~/components/Card";
import { Container } from "~/components/Container";
import { GitHubIcon, WhatsAppIcon } from "~/components/SocialIcons";

import loreto1 from "~/images/photos/loreto.png";
import loreto2 from "~/images/photos/loreto2.png";
import estero from "~/images/photos/estero.png";
import golden from "~/images/photos/golden_co.png";
import golden2 from "~/images/photos/golden_co2.png";

import { articles, type Article } from "~/lib/articles";
import { Input, Textarea } from "@headlessui/react";
import { ArrowDownIcon, BriefcaseIcon, MailIcon } from "~/components/icons";
import type { Route } from "./+types/home";
import { sendEmail } from "~/services/mail";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Obet Reyes - Desarrollador y Consultor de Software" },
    {
      name: "description",
      content:
        "Desarrollador de software especializado en sistemas computacionales, bases de datos, redes e inteligencia artificial. Consultoría y desarrollo de soluciones tecnológicas en Baja California Sur.",
    },
    {
      name: "keywords",
      content:
        "desarrollador software, consultor tecnológico, programador, sistemas computacionales, inteligencia artificial, bases de datos, redes, Baja California Sur, desarrollo web, API, TypeScript, JavaScript, Java, Backend",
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
        "Desarrollador de software especializado en sistemas computacionales, bases de datos, redes e inteligencia artificial. Consultoría y desarrollo de soluciones tecnológicas.",
    },
    { property: "og:type", content: "website" },
    { property: "og:url", content: "https://tu-dominio.com" }, // Replace with your actual domain
    { property: "og:image", content: "https://tu-dominio.com/og-image.jpg" }, // Add an Open Graph image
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
        "Desarrollador de software especializado en sistemas computacionales, bases de datos, redes e inteligencia artificial.",
    },
    {
      name: "twitter:image",
      content: "https://tu-dominio.com/twitter-image.jpg",
    }, // Add a Twitter image

    // Additional SEO tags
    { name: "geo.region", content: "MX-BCS" },
    { name: "geo.placename", content: "Baja California Sur" },
    { name: "geo.position", content: "24.1426;-110.3128" }, // Approximate coordinates for BCS
    { name: "ICBM", content: "24.1426, -110.3128" },

    // Language and canonical
    { httpEquiv: "content-language", content: "es-MX" },
    { rel: "canonical", href: "https://tu-dominio.com" }, // Replace with your actual domain
  ];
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

function Article({ article }: { article: Article }) {
  return (
    <Card as="article">
      <Card.Title to={article.to}>{article.title}</Card.Title>
      <Card.Eyebrow as="time" dateTime={article.date} decorate>
        {article.date}
      </Card.Eyebrow>
      <Card.Description>{article.description}</Card.Description>
      <Card.Cta>Leer articulo</Card.Cta>
    </Card>
  );
}

function SocialLink({
  icon: Icon,
  ...props
}: React.ComponentPropsWithoutRef<typeof Link> & {
  icon: React.ComponentType<{ className?: string }>;
}) {
  return (
    <Link className="group -m-1 p-1" {...props}>
      <Icon className="h-6 w-6 fill-zinc-500 transition group-hover:fill-zinc-600 dark:fill-zinc-400 dark:group-hover:fill-zinc-300" />
    </Link>
  );
}

function Newsletter() {
  return (
    <form
      action="/thank-you"
      className="rounded-2xl border border-zinc-100 p-6 dark:border-zinc-700/40"
    >
      <h2 className="flex text-sm font-semibold text-zinc-900 dark:text-zinc-100">
        <MailIcon className="h-6 w-6 flex-none" />
        <span className="ml-3">Suscribete a mis publicaciones</span>
      </h2>
      <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
        obten una notificacion cada vez que publico un articulo nuevo
      </p>
      <div
        data-supascribe-embed-id="779894851215"
        data-supascribe-subscribe
      ></div>
    </form>
  );
}

interface Role {
  project: string;
  title: string;
  start: string | { label: string; dateTime: string };
  to: string;
}

function Role({ role }: { role: Role }) {
  let startLabel =
    typeof role.start === "string" ? role.start : role.start.label;
  let startDate =
    typeof role.start === "string" ? role.start : role.start.dateTime;

  return (
    <Link to={role.to} target="_blank">
      <li className="flex gap-4">
        <dl className="flex flex-auto flex-wrap gap-x-2">
          <dt className="sr-only">Proyecto</dt>
          <dd className="w-full flex-none text-sm font-medium text-zinc-900 dark:text-zinc-100">
            {role.project}
          </dd>
          <dt className="sr-only">titulo</dt>
          <dd className="text-xs text-zinc-500 dark:text-zinc-400">
            {role.title}
          </dd>
          <dt className="sr-only">Fecha</dt>
          <dd className="ml-auto text-xs text-zinc-400 dark:text-zinc-500">
            <time dateTime={startDate}>{startLabel}</time>{" "}
          </dd>
        </dl>
      </li>
    </Link>
  );
}

function Resume() {
  let resume: Array<Role> = [
    {
      project: "tidely",
      title:
        "Agentes de IA para atención automatizada en múltiples canales por medio de RAG",
      start: "2025",
      to: "https://youtu.be/xLCemhZIxEg?si=3siRKMC3aAV69PqN",
    },
    {
      project: "cms embebido en un sitio web de una empresa",
      title: "next js, content editable, prisma, next auth",
      start: "2023",
      to: "https://github.com/obetReyes/website/tree/main",
    },
    {
      project: "Api estados, municipios y colonias de mexico ",
      title: "typescript, express js, api keys, JWT tokens",
      start: "2022",
      to: "https://github.com/obetReyes/api-edos-mexico",
    },
  ];

  return (
    <div
      className="rounded-2xl border border-zinc-100 p-6 dark:border-zinc-700/40"
      id="projects"
    >
      <h2 className="flex text-sm font-semibold text-zinc-900 dark:text-zinc-100">
        <BriefcaseIcon className="h-6 w-6 flex-none" />
        <span className="ml-3">Proyectos</span>
      </h2>
      <ol className="mt-6 space-y-4">
        {resume.map((role, roleIndex) => (
          <Role key={roleIndex} role={role} />
        ))}
      </ol>
      <a href="/cv_obet.pdf" download="cv_obet_reyes.pdf">
        <Button variant="primary" className="group mt-6 w-full">
          Descargar CV
          <ArrowDownIcon className="h-4 w-4 stroke-zinc-400 transition group-active:stroke-zinc-600 " />
        </Button>
      </a>
    </div>
  );
}

function Photos() {
  let rotations = [
    "rotate-2",
    "-rotate-2",
    "rotate-2",
    "rotate-2",
    "-rotate-2",
  ];

  return (
    <div className="mt-16 sm:mt-20">
      <div className="-my-4 flex justify-center gap-5 overflow-hidden py-4 sm:gap-8">
        {[loreto1, loreto2, estero, golden2, golden].map(
          (image, imageIndex) => (
            <div
              key={image}
              className={clsx(
                "relative aspect-9/10 w-44 flex-none overflow-hidden rounded-xl bg-zinc-100 sm:w-72 sm:rounded-2xl dark:bg-zinc-800",
                rotations[imageIndex % rotations.length]
              )}
            >
              <img
                src={image}
                alt=""
                sizes="(min-width: 640px) 18rem, 11rem"
                className="absolute inset-0 h-full w-full object-cover"
              />
            </div>
          )
        )}
      </div>
    </div>
  );
}

export default async function Home() {
  let fetcher = useFetcher();

  return (
    <>
      <Container className="mt-9" id="about">
        <div className="max-w-2xl">
          <h1 className="text-4xl font-bold tracking-tight text-zinc-800 sm:text-5xl dark:text-zinc-100">
            Desarollador y consultor de software
          </h1>
          <p className="mt-6 text-base text-zinc-600 dark:text-zinc-400">
            mi nombre es OBET REYES, vivo en BAJA CALIFORNIA SUR, me gusta el
            desarollo de software y todo lo que comprende el area de sistemas
            computacionales (redes, bases de datos, sistemas operativos) e
            incluso la inteligencia artificial, me gusta probar e investigar
            sobre soluciones que apliquen la tecnologia para problemas de la
            vida diaria
          </p>
          <div className="mt-6 flex gap-6">
            <SocialLink
              target="_blank"
              to="https://github.com/obetReyes"
              aria-label="Follow on GitHub"
              icon={GitHubIcon}
            />

            <SocialLink
              target="_blank"
              to="https://wa.me/+526241135681"
              aria-label="Send me a whatsapp message"
              icon={WhatsAppIcon}
            />
          </div>
        </div>
      </Container>
      <Photos />
      <Container className="mt-24 md:mt-28" id="articles">
        <div className="mx-auto grid max-w-xl grid-cols-1 gap-y-20 lg:max-w-none lg:grid-cols-2">
          <div className="flex flex-col gap-16">
            {articles.map((article) => (
              <Article key={article.to} article={article} />
            ))}
          </div>
          <div className="space-y-10 lg:pl-16 xl:pl-24">
            <Newsletter />
            <Resume />
            <fetcher.Form
              method="post"
              className="shadow flex flex-col gap-4 p-4"
            >
              <div>
                <h3 className="font-semibold">enviame un mensaje</h3>
                <p className="text-sm text-zinc-600 ">
                  puedes enviarme un correo electronico para contactarme o para
                  cualquier peticion
                </p>
              </div>

              <Input
                id="subject"
                name="subject"
                className={"border border-gray-500 rounded-lg p-1"}
                type="text"
                placeholder="nombre"
                required
              />
              <Input
                id="email"
                name="email"
                type="email"
                className={"border border-gray-500 rounded-lg p-1"}
                placeholder="correo electronico"
                required
              />
              <Textarea
                id="emailContent"
                name="emailContent"
                className={"border border-gray-500 rounded-lg p-1"}
                placeholder="escribe aqui tu mensaje"
                required
              ></Textarea>
              <Button type="submit">enviar mensaje</Button>
              {fetcher.data?.data && (
                <p className="text-sm text-zinc-600 ">
                  tu correo se ha enviado me contactare contigo lo antes posible
                  ...
                </p>
              )}
              {fetcher.state !== "idle" && (
                <p className="text-sm text-zinc-600 ">
                  enviado correo electronico...
                </p>
              )}
              {fetcher.data?.error && (
                <p style={{ color: "red" }}>{fetcher.data.error}</p>
              )}
            </fetcher.Form>
            <div className="mt-6 flex gap-6">
              <SocialLink
                target="_blank"
                to="https://github.com/obetReyes"
                aria-label="Follow on GitHub"
                icon={GitHubIcon}
              />

              <SocialLink
                target="_blank"
                to="https://wa.me/+526241135681"
                aria-label="Send me a whatsapp message"
                icon={WhatsAppIcon}
              />
            </div>
          </div>
        </div>
      </Container>
    </>
  );
}
