import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { Analytics } from "@vercel/analytics/react";
import "./index.css";
import App from "./App.jsx";

const tree = (
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
    <Analytics />
  </StrictMode>
);

const root = document.getElementById("root");
if (root.dataset.prerendered === "true") hydrateRoot(root, tree, {onRecoverableError(error) {(window.__seoHydrationErrors ||= []).push(error.message);}});
else createRoot(root).render(tree);

requestAnimationFrame(() => {document.documentElement.dataset.clientReady = "true";});
