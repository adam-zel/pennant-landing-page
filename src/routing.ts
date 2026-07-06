export type AppRoute = "landing" | "privacy";

export function getRoute(pathname: string): AppRoute {
  if (pathname === "/privacy" || pathname === "/privacy/") {
    return "privacy";
  }
  return "landing";
}
