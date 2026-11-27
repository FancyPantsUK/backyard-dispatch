import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
  index("routes/home.tsx"),
  route("dispatch", "routes/dispatch.latest.tsx"),
  route("dispatch/archive", "routes/dispatch.archive.tsx"),
  route("dispatch/:edition", "routes/dispatch.edition.tsx"),
  route("stories/:slug", "routes/stories.slug.tsx"),
  route("about", "routes/about.tsx"),
  route("*", "routes/not-found.tsx"),
] satisfies RouteConfig;
