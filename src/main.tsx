import { lazy, Suspense } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { SunsetPage } from "./SunsetPage";

const root = createRoot(document.getElementById("root")!);

// The hosted ootdfit.com build sets VITE_SUNSET_PLACEHOLDER=1 (scripts/vercel-build.sh)
// and serves only the static sunset page. Any other build, such as `npm run dev` for
// self-hosters, runs the full app. Vite inlines the flag, so the placeholder build drops
// the app and its Convex client entirely.
if (import.meta.env.VITE_SUNSET_PLACEHOLDER === "1") {
  root.render(<SunsetPage />);
} else {
  const ConvexAppRoot = lazy(() => import("./ConvexAppRoot"));
  root.render(
    <Suspense fallback={null}>
      <ConvexAppRoot />
    </Suspense>,
  );
}
