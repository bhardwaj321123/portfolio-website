import { renderToString } from "react-dom/server";
import Site from "./Site.jsx";

// Runs in Node.js during "npm run build", never in the browser.
export const html = renderToString(<Site />);
