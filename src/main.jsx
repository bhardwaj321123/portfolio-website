import { createRoot, hydrateRoot } from "react-dom/client";
import Site from "./Site.jsx";
import "./style.css";

const root = document.getElementById("root");

// The built site already has its text in the HTML, so React only takes it over.
// The development server starts with an empty page.
if (root.firstElementChild) hydrateRoot(root, <Site />);
else createRoot(root).render(<Site />);
