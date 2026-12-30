import ReactDOM from "react-dom/client";
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import './index.css'
import { ContentProvider } from "./content/ContentProvider";
import Root from "./Components/Root/Root";
import Home from "./Components/Pages/Home/Home";

/**
 * Every route but the home page is fetched on demand, so a first visit only
 * downloads the landing page. The router shows the previous screen while the
 * next one arrives, so there is no blank flash.
 */
const page = (load) => async () => ({ Component: (await load()).default });

const router = createBrowserRouter([
  {
    path: "/",
    element: <Root></Root>,
    children: [
      {
        path: "/",
        element: <Home></Home>
      },
      {
        path: "/services",
        lazy: page(() => import("./Components/Pages/Services/Services")),
      },
      {
        path: "/products",
        lazy: page(() => import("./Components/Pages/Products/Products")),
      },
      {
        path: "/drawings",
        lazy: page(() => import("./Components/Pages/Drawings/Drawings")),
      },
      {
        path: "/products/:slug",
        lazy: page(() => import("./Components/Pages/Products/ProductDetails")),
      },
      {
        path: "/services/:slug",
        lazy: page(() => import("./Components/Pages/Services/ServiceDetails")),
      },
      {
        path: "/projects",
        lazy: page(() => import("./Components/Pages/Projects/Projects")),
      },
      {
        path: "/about",
        lazy: page(() => import("./Components/Pages/About/About")),
      },
      {
        path: "/contact",
        lazy: page(() => import("./Components/Pages/Contact/Contact")),
      },
      {
        path: "/media",
        lazy: page(() => import("./Components/Pages/Media/Media")),
      },
      // Custom pages created in the admin (or the 404 page when nothing matches)
      {
        path: "*",
        lazy: page(() => import("./Components/Pages/CustomPage/CatchAll")),
      },
    ]
  },
  {
    // Admin panel (login + content editor). Lazy-loaded so visitors never download it.
    path: "/admin/*",
    lazy: async () => ({ Component: (await import("./Components/Admin/AdminApp")).default }),
  },
]);

const root = document.getElementById("root");

ReactDOM.createRoot(root).render(
  <ContentProvider>
    <RouterProvider router={router} />
  </ContentProvider>,
);
