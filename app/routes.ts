import { type RouteConfig, index, layout } from "@react-router/dev/routes";

export default [
    layout("pages/layout.tsx", [
    index("pages/home.tsx")

    ]),
] satisfies RouteConfig;

