import { StrictMode } from "react"
import { createRoot } from "react-dom/client"

import "./index.css"
import App from "./App.tsx"
import { ThemeProvider } from "@/components/theme-provider.tsx"

if (
  import.meta.env.DEV &&
  new URLSearchParams(window.location.search).get("fonts") === "local"
) {
  const stylesheet = document.createElement("link")
  stylesheet.rel = "stylesheet"
  stylesheet.href = `${import.meta.env.BASE_URL}src/fonts/preview.css`
  document.head.append(stylesheet)
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ThemeProvider defaultTheme="dark" storageKey="leonida-theme">
      <App />
    </ThemeProvider>
  </StrictMode>
)
