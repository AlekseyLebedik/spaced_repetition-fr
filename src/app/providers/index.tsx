import { Router } from "../Routes";
import { ThemeProvider } from "./ThemeProvider";

export const Provider = () => (
  <ThemeProvider>
    <Router />
  </ThemeProvider>
);
