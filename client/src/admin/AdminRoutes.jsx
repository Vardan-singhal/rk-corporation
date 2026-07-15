import { Routes, Route } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import ProtectedRoute from "./components/layout/ProtectedRoute";
import AdminLayout from "./layouts/AdminLayout";
import Login from "./pages/auth/Login";
import Dashboard from "./pages/dashboard/Dashboard";
import GalleryList from "./pages/gallery/GalleryList";
import GalleryForm from "./pages/gallery/GalleryForm";
import TeamList from "./pages/team/TeamList";
import TeamForm from "./pages/team/TeamForm";
import TeamDescriptionForm from "./pages/team/TeamDescriptionForm";
import CategoryList from "./pages/categories/CategoryList";
import FooterForm from "./pages/footer/FooterForm";
import ContactForm from "./pages/contact/ContactForm";
import EnquiryList from "./pages/enquiries/EnquiryList";
import JobList from "./pages/career/JobList";
import JobForm from "./pages/career/JobForm";
import ApplicationList from "./pages/career/ApplicationList";
import BlogList from "./pages/blogs/BlogList";
import BlogForm from "./pages/blogs/BlogForm";
import ProductList from "./pages/product/ProductList";
import ProductForm from "./pages/product/ProductForm";
import NavbarManager from "./pages/navbar/NavbarManager";

const AdminRoutes = () => {
  return (
    <AuthProvider>
      <Routes>
        <Route index element={<Login />} />
        <Route element={<ProtectedRoute />}>
          <Route element={<AdminLayout />}>
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="gallery" element={<GalleryList />} />
            <Route path="gallery/new" element={<GalleryForm />} />
            <Route path="gallery/:id/edit" element={<GalleryForm />} />
            <Route path="team" element={<TeamList />} />
            <Route path="team/new" element={<TeamForm />} />
            <Route path="team/:id/edit" element={<TeamForm />} />
            <Route path="team/description" element={<TeamDescriptionForm />} />
            <Route path="categories" element={<CategoryList />} />
            <Route path="footer" element={<FooterForm />} />
            <Route path="contact" element={<ContactForm />} />
            <Route path="enquiries" element={<EnquiryList />} />
            <Route path="career" element={<JobList />} />
<Route path="career/new" element={<JobForm />} />
<Route path="career/:id/edit" element={<JobForm />} />
<Route path="applications" element={<ApplicationList />} />
<Route path="blogs" element={<BlogList />} />
<Route path="blogs/new" element={<BlogForm />} />
<Route path="blogs/:id/edit" element={<BlogForm />} />
<Route path="products" element={<ProductList />} />
<Route path="products/new" element={<ProductForm />} />
<Route path="products/:id/edit" element={<ProductForm />} />
<Route path="navbar" element={<NavbarManager />} />
          </Route>
        </Route>
      </Routes>
    </AuthProvider>
  );
};

export default AdminRoutes;
