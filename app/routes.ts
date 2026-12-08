import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
	index("routes/home.tsx"),
	route(":legacy", "routes/legacy-redirects.ts"),
] satisfies RouteConfig;
