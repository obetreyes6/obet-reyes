import { type RouteConfig, index, layout, route } from "@react-router/dev/routes";

export default [
    layout("pages/layout.tsx", [
        index("pages/home.tsx"),
        route("articles/:slug", "pages/article.tsx"),
        route("contact", "pages/contact.tsx"),
        route("*", "./pages/404.tsx"),
    ]),
] satisfies RouteConfig;

