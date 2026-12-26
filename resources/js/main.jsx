
import ReactDOM from "react-dom/client";
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import './index.css'
import { ContentProvider } from "./content/ContentProvider";
import Root from "./Components/Root/Root";
import Home from "./Components/Pages/Home/Home";
import Services from "./Components/Pages/Services/Services";
import Products from "./Components/Pages/Products/Products";
import ProductDetails from "./Components/Pages/Products/ProductDetails";
import ServiceDetails from "./Components/Pages/Services/ServiceDetails";
import Drawings from "./Components/Pages/Drawings/Drawings";
import About from "./Components/Pages/About/About";
import Contact from "./Components/Pages/Contact/Contact";
import Media from "./Components/Pages/Media/Media";
import Projects from "./Components/Pages/Projects/Projects";
import CatchAll from "./Components/Pages/CustomPage/CatchAll";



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
        element: <Services></Services>
      },
      {
        path: "/products",
        element:  <Products></Products>
      },
      { path: "/drawings", element: <Drawings></Drawings> },
      { path: "/products/:slug", element: <ProductDetails></ProductDetails> },
      { path: "/services/:slug", element: <ServiceDetails></ServiceDetails> },
      {
        path: "/projects",
        element:  <Projects></Projects>
      },
      {
        path: "/about",
        element:  <About></About>
      },
      {
        path: "/contact",
        element:  <Contact></Contact>
      },
      {
        path: "/media",
        element:  <Media></Media>
      },
      // Custom pages created in the admin (or the 404 page when nothing matches)
      { path: "*", element: <CatchAll></CatchAll> },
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
