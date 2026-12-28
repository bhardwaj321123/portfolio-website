import { StrictMode } from "react";
import CssBaseline from "@mui/material/CssBaseline";
import { ThemeProvider } from "@mui/material/styles";
import { theme } from "./theme.js";
import App from "./App.jsx";

// The whole page with its theme. Used by main.jsx in the browser, and by
// prerender.jsx when the site is built.
export default function Site() {
  return (
    <StrictMode>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <App />
      </ThemeProvider>
    </StrictMode>
  );
}
