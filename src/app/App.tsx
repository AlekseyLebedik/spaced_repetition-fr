import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import { Provider } from "./providers";

import "./globals.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Provider />
  </StrictMode>,
);
