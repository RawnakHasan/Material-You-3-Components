import { createRoot } from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router";
import Home from "@/pages/Home";
import "@/css/index.css";
import { ThemeProvider } from "@/providers/ThemeProvider";
import { ComponentsIndex } from "@/pages/Components";
import { ComponentPage } from "@/pages/ComponentsPage";
import "@/lib/palette/sync";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Home />,
  },
  {
    path: "/components",
    element: <ComponentsIndex />,
  },
  {
    path: "/components/:slug",
    element: <ComponentPage />,
  },
]);

createRoot(document.getElementById("root")!).render(
  <ThemeProvider>
    <RouterProvider router={router} />
  </ThemeProvider>,
);
