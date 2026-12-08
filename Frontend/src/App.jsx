import { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { initialProperties, initialEnquiries, initialUsers } from "./data/mockData";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

// react-hot-toast
import { Toaster } from 'react-hot-toast'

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

function LayoutWrapper({ children, currentUser, onLogout, compareCount }) {
  const location = useLocation();
  const isAdminRoute = location.pathname.startsWith("/admin");

  return (
    <div className="min-h-screen flex flex-col">
      {!isAdminRoute && (
        <Navbar
          currentUser={currentUser}
          onLogout={onLogout}
          compareCount={compareCount}
        />
      )}
      <main className="flex-1">{children}</main>
      {!isAdminRoute && <Footer />}
    </div>
  );
}

export default function App() {
  const [properties, setProperties] = useState(() => {
    const saved = localStorage.getItem("propnest_properties");
    return saved ? JSON.parse(saved) : initialProperties;
  });

  const [enquiries, setEnquiries] = useState(() => {
    const saved = localStorage.getItem("propnest_enquiries");
    return saved ? JSON.parse(saved) : initialEnquiries;
  });

  const [users] = useState(initialUsers);

  const [currentUser, setCurrentUser] = useState(() => {
    const saved = localStorage.getItem("propnest_user");
    return saved ? JSON.parse(saved) : null;
  });

  const [isAdmin, setIsAdmin] = useState(() => {
    return localStorage.getItem("propnest_admin") === "true";
  });

  const [savedIds, setSavedIds] = useState(["prop-1"]);
  const [compareIds, setCompareIds] = useState(["prop-1", "prop-2"]);

  useEffect(() => {
    localStorage.setItem("propnest_properties", JSON.stringify(properties));
  }, [properties]);

  useEffect(() => {
    localStorage.setItem("propnest_enquiries", JSON.stringify(enquiries));
  }, [enquiries]);

  const handleLogin = (userData) => {
    setCurrentUser(userData);
    localStorage.setItem("propnest_user", JSON.stringify(userData));
  };

  const handleLogout = () => {
    setCurrentUser(null);
    localStorage.removeItem("propnest_user");
  };

  const handleAdminLogin = (status) => {
    setIsAdmin(status);
    localStorage.setItem("propnest_admin", String(status));
  };

  const handleAdminLogout = () => {
    setIsAdmin(false);
    localStorage.removeItem("propnest_admin");
  };

  const toggleSave = (id) => {
    setSavedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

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

  const addEnquiry = (newReq) => {
    setEnquiries((prev) => [newReq, ...prev]);
  };

  const updateEnquiryStatus = (id, status) => {
    setEnquiries((prev) =>
      prev.map((item) => (item.id === id ? { ...item, status } : item))
    );
  };

  const saveProperty = (propData, isEdit) => {
    if (isEdit) {
      setProperties((prev) => prev.map((p) => (p.id === propData.id ? propData : p)));
    } else {
      setProperties((prev) => [propData, ...prev]);
    }
  };

  const updatePropertyStatus = (id, status) => {
    setProperties((prev) =>
      prev.map((p) => (p.id === id ? { ...p, status } : p))
    );
  };

  const deleteProperty = (id) => {
    if (window.confirm("Delete this property?")) {
      setProperties((prev) => prev.filter((p) => p.id !== id));
    }
  };

  return (
    <BrowserRouter>
      <LayoutWrapper
        currentUser={currentUser}
        onLogout={handleLogout}
        compareCount={compareIds.length}
      >
        <Routes>
          {/* Public Routes */}
          <Route
            path="/"
            element={
              <Home
                properties={properties}
                savedIds={savedIds}
                onToggleSave={toggleSave}
                compareIds={compareIds}
                onToggleCompare={toggleCompare}
              />
            }
          />
          <Route
            path="/properties"
            element={
              <Properties
                properties={properties}
                savedIds={savedIds}
                onToggleSave={toggleSave}
                compareIds={compareIds}
                onToggleCompare={toggleCompare}
              />
            }
          />
          <Route
            path="/properties/:id"
            element={
              <PropertyDetail
                properties={properties}
                currentUser={currentUser}
                onAddEnquiry={addEnquiry}
                savedIds={savedIds}
                onToggleSave={toggleSave}
                compareIds={compareIds}
                onToggleCompare={toggleCompare}
              />
            }
          />
          <Route
            path="/compare"
            element={
              <Compare
                properties={properties}
                compareIds={compareIds}
                onToggleCompare={toggleCompare}
              />
            }
          />
          <Route path="/emi" element={<EmiCalculator />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />

          {/* Auth & Buyer Account */}
          <Route path="/login" element={<Login onLogin={handleLogin} />} />
          <Route path="/register" element={<Register onLogin={handleLogin} />} />
          <Route
            path="/account"
            element={
              <MyAccount
                currentUser={currentUser}
                properties={properties}
                savedIds={savedIds}
                onToggleSave={toggleSave}
                compareIds={compareIds}
                onToggleCompare={toggleCompare}
                enquiries={enquiries}
              />
            }
          />

          {/* Admin Routes */}
          <Route
            path="/admin/login"
            element={<AdminLogin onAdminLogin={handleAdminLogin} />}
          />
          <Route
            path="/admin/dashboard"
            element={
              <Dashboard
                isAdmin={isAdmin}
                onAdminLogout={handleAdminLogout}
                properties={properties}
                enquiries={enquiries}
                users={users}
              />
            }
          />
          <Route
            path="/admin/properties"
            element={
              <ManageProperties
                isAdmin={isAdmin}
                onAdminLogout={handleAdminLogout}
                properties={properties}
                onUpdateStatus={updatePropertyStatus}
                onDeleteProperty={deleteProperty}
              />
            }
          />
          <Route
            path="/admin/add-property"
            element={
              <PropertyForm
                isAdmin={isAdmin}
                onAdminLogout={handleAdminLogout}
                properties={properties}
                onSaveProperty={saveProperty}
              />
            }
          />
          <Route
            path="/admin/edit-property/:id"
            element={
              <PropertyForm
                isAdmin={isAdmin}
                onAdminLogout={handleAdminLogout}
                properties={properties}
                onSaveProperty={saveProperty}
              />
            }
          />
          <Route
            path="/admin/leads"
            element={
              <ManageLeads
                isAdmin={isAdmin}
                onAdminLogout={handleAdminLogout}
                enquiries={enquiries}
                onUpdateEnquiryStatus={updateEnquiryStatus}
                users={users}
              />
            }
          />
        </Routes>
      </LayoutWrapper>

      <div><Toaster
        position="top-center"
        containerStyle={{ top: 70 }}
        reverseOrder={false}
        toastOptions={{
          duration: 3000,
          style: { fontWeight: 650 }
        }}
      /></div>

    </BrowserRouter>
  );
}