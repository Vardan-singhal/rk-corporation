import React from "react";
import { lazy, Suspense } from "react";
import {
  createBrowserRouter,
  ScrollRestoration,
  RouterProvider,
  Outlet,
} from "react-router-dom";
import Navbar from "./common/Navbar";
import Footer from "./common/Footer";
import Home from "./pages/Home/Home";
import ContactPage from "./pages/contact/Contact";
import AboutUs from "./pages/about/AboutUs";
import BlogPage from "./pages/blog/Blog";
import BlogDetail from "./pages/blog/Blogdetails";
import Careers from "./pages/career/Career";
import ProductList from "./pages/product/Productmain";
import ProductDetail from "./pages/product/ProductDetail";
import Gallery from "./pages/gallery/Gallery";

// Admin is lazy-loaded so its JS never ships to public site visitors
const AdminRoutes = lazy(() => import("./admin/AdminRoutes"));

const Layout = () => {
  return (
    <>
      <ScrollRestoration />
      <Navbar />
      <Outlet /> {/* This is where child routes will render */}
      <Footer />
    </>
  );
};

const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      {
        path: "/",
        element: <Home />,
      },
      {
        path: "/contact",
        element: <ContactPage />,
      },
      {
        path: "/about",
        element: <AboutUs />,
      },
      {
        path: "/blog",
        element: <BlogPage />,
      },
      {
        path: "/blog/:id",
        element: <BlogDetail />,
      },
      {
        path: "/career",
        element: <Careers />,
      },
      {
        path: "/productmain",
        element: <ProductList />,
      },
      {
        path: "/product/:id",
        element: <ProductDetail />,
      },
      {
        path: "/gallery",
        element: <Gallery />,
      },
    ],
  },
  // Admin — separate top-level route, no Layout wrapper, so no public Navbar/Footer
  {
    path: "/admin/*",
    element: (
      <Suspense fallback={<div className="p-10 text-center">Loading admin panel...</div>}>
        <AdminRoutes />
      </Suspense>
    ),
  },
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;