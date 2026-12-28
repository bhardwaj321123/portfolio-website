import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Tells the browser to run and load only this site's own files. If someone ever
// managed to slip a script into the page, the browser would refuse to run it.
// "unsafe-inline" is for styles only: Material UI writes its styles into the page.
const policy = [
  "default-src 'none'",
  "script-src 'self'",
  "style-src 'self' 'unsafe-inline'",
  "font-src 'self'",
  "img-src 'self' data: blob:",
  "connect-src 'self'",
  "base-uri 'none'",
  "form-action 'none'",
].join("; ");

const contentPolicy = {
  name: "content-policy",
  apply: "build", // the development server needs inline scripts
  transformIndexHtml: () => [
    { tag: "meta", attrs: { "http-equiv": "Content-Security-Policy", content: policy }, injectTo: "head-prepend" },
  ],
};

export default defineConfig({
  plugins: [react(), contentPolicy],
  // Relative paths, so the site works at username.github.io/any-repo-name/
  base: "./",
});
