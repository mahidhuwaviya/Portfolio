import { createRoot } from "react-dom/client";
import App from "./App";
import { applyStoredTheme } from "./components/ui/ThemePicker";
import "./index.css";

// Apply the visitor's saved color theme before the first paint
applyStoredTheme();

createRoot(document.getElementById("root")!).render(<App />);
