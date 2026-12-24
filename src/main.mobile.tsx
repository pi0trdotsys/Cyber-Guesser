import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { RouterProvider, createRouter, createMemoryHistory } from "@tanstack/react-router";
import { routeTree } from "./routeTree.gen";
import "./styles.css";
import { StatusBar } from "@capacitor/status-bar";
StatusBar.hide();

// index.mobile.html is already the whole page. The shell of the website would put a second <html> and <body>
// inside #root, and then React loops for ever on the first event of a dialog, which is attached to the body.
Object.assign(routeTree.options, { shellComponent: undefined });

const memoryHistory = createMemoryHistory({ initialEntries: ["/"] });
const router = createRouter({ routeTree, history: memoryHistory });

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
);
