import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import { stripSlash } from "./lib/routes";
import "./commercial.css";
import "./refino.css";

const root = document.getElementById("root")!;
const app = (
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

// Só hidrata quando o HTML recebido é o desta rota; caso contrário monta do zero.
if (root.dataset.route && stripSlash(root.dataset.route) === stripSlash(window.location.pathname)) {
  ReactDOM.hydrateRoot(root, app);
} else {
  ReactDOM.createRoot(root).render(app);
}
