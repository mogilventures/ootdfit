import { lazy, Suspense } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { SunsetPage } from "./SunsetPage";

const root = createRoot(document.getElementById("root")!);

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
