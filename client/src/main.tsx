import { createRoot } from "react-dom/client";
import App from "./App";
import "./index.css";

const root = createRoot(document.getElementById("root")!);

if (import.meta.env.DEV) {
  // Local-only palette picker; this branch is removed from production builds.
  import("./components/ui/ThemePreview").then(({ default: ThemePreview, applyStoredTheme }) => {
    applyStoredTheme();
    root.render(<><App /><ThemePreview /></>);
  });
} else {
  root.render(<App />);
}
