import { useState } from "react";
import { BrowserRouter, Routes, Route, useLocation, Navigate } from "react-router-dom";
import { Toaster } from "react-hot-toast";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import Properties from "./pages/Properties";
import PropertyDetail from "./pages/PropertyDetail";
import Compare from "./pages/Compare";
import EmiCalculator from "./pages/EmiCalculator";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Login from "./pages/Login";
import Register from "./pages/Register";
import MyAccount from "./pages/MyAccount";

import AdminLogin from "./admin/AdminLogin";
import Dashboard from "./admin/Dashboard";
import ManageProperties from "./admin/ManageProperties";
import PropertyForm from "./admin/PropertyForm";
import ManageLeads from "./admin/ManageLeads";
import AdminContact from "./admin/AdminContact";

// Admin route protection (bina adminToken redirect to /admin/login)
function AdminRoute({ children }) {
  const adminToken = localStorage.getItem("adminToken");
  const adminUser = JSON.parse(localStorage.getItem("adminUser") || "null");

  if (!adminToken || adminUser?.role !== "admin") {
    return <Navigate to="/admin/login" replace />;
  }
  return children;
}

function LayoutWrapper({ children, compareCount }) {
  const location = useLocation();
  const isAdminRoute = location.pathname.startsWith("/admin");

  return (
    <div className="min-h-screen flex flex-col">
      {!isAdminRoute && <Navbar compareCount={compareCount} />}
      <main className="flex-1">{children}</main>
      {!isAdminRoute && <Footer />}
    </div>
  );
}

export default function App() {
  const [compareIds, setCompareIds] = useState([]);

  const toggleCompare = (id) => {
    setCompareIds((prev) => {
      if (prev.includes(id)) return prev.filter((item) => item !== id);
      if (prev.length >= 3) {
        alert("You can compare up to 3 properties at a time.");
        return prev;
      }
      return [...prev, id];
    });
  };

  return (
    <BrowserRouter>
      <LayoutWrapper compareCount={compareIds.length}>
        <Routes>
          {/* Public Routes */}
          <Route
            path="/"
            element={<Home compareIds={compareIds} onToggleCompare={toggleCompare} />}
          />
          <Route
            path="/properties"
            element={<Properties compareIds={compareIds} onToggleCompare={toggleCompare} />}
          />
          <Route
            path="/properties/:id"
            element={<PropertyDetail compareIds={compareIds} onToggleCompare={toggleCompare} />}
          />
          <Route
            path="/compare"
            element={<Compare compareIds={compareIds} onToggleCompare={toggleCompare} />}
          />
          <Route path="/emi" element={<EmiCalculator />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />

          {/* Auth & Buyer Account */}
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route
            path="/account"
            element={<MyAccount compareIds={compareIds} onToggleCompare={toggleCompare} />}
          />

          {/* Admin Routes */}
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route path="/admin" element={<Navigate to="/admin/dashboard" replace />} />
          <Route
            path="/admin/dashboard"
            element={
              <AdminRoute>
                <Dashboard />
              </AdminRoute>
            }
          />
          <Route
            path="/admin/properties"
            element={
              <AdminRoute>
                <ManageProperties />
              </AdminRoute>
            }
          />
          <Route
            path="/admin/add-property"
            element={
              <AdminRoute>
                <PropertyForm />
              </AdminRoute>
            }
          />
          <Route
            path="/admin/edit-property/:id"
            element={
              <AdminRoute>
                <PropertyForm />
              </AdminRoute>
            }
          />
          <Route
            path="/admin/leads"
            element={
              <AdminRoute>
                <ManageLeads />
              </AdminRoute>
            }
          />
          <Route
            path="/admin/contact"
            element={
              <AdminRoute>
                <AdminContact />
              </AdminRoute>
            }
          />
        </Routes>
      </LayoutWrapper>

      <Toaster
        position="top-center"
        containerStyle={{ top: 70 }}
        reverseOrder={false}
        toastOptions={{
          duration: 3000,
          style: { fontWeight: 650 },
        }}
      />
    </BrowserRouter>
  );
}