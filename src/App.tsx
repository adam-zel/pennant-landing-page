import { useSyncExternalStore } from "react";
import { LandingPage } from "./pages/LandingPage";
import { PrivacyPage } from "./pages/PrivacyPage";
import { getRoute } from "./routing";
import "./styles/global.css";

function subscribeToPathname(onStoreChange: () => void) {
  window.addEventListener("popstate", onStoreChange);
  return () => window.removeEventListener("popstate", onStoreChange);
}

function getPathnameSnapshot() {
  return window.location.pathname;
}

function getServerPathnameSnapshot() {
  return "/";
}

export default function App() {
  const pathname = useSyncExternalStore(
    subscribeToPathname,
    getPathnameSnapshot,
    getServerPathnameSnapshot,
  );

  const route = getRoute(pathname);

  if (route === "privacy") {
    return <PrivacyPage />;
  }

  return <LandingPage />;
}
