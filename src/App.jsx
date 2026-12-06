import { useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import AOS from 'aos';
import 'aos/dist/aos.css';

import { AuthProvider, useAuth } from './context/AuthContext';
import { AdminProvider, useAdmin } from './context/AdminContext';
import MainLayout from './layouts/MainLayout';
import DashboardLayout from './layouts/DashboardLayout';
import AdminLayout from './layouts/AdminLayout';

import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import Templates from './pages/Templates';
import Pricing from './pages/Pricing';
import Contact from './pages/Contact';
import PrivacyPolicy from './pages/PrivacyPolicy';
import TermsAndConditions from './pages/TermsAndConditions';
import RefundPolicy from './pages/RefundPolicy';
import ShippingPolicy from './pages/ShippingPolicy';

import Login from './pages/Login';
import Register from './pages/Register';
import ForgotPassword from './pages/ForgotPassword';

import DashboardOverview from './pages/dashboard/DashboardOverview';
import MyProfile from './pages/dashboard/MyProfile';
import SavedCards from './pages/dashboard/SavedCards';
import GenerateIDCards from './pages/dashboard/GenerateIDCards';
import MyOrders from './pages/dashboard/MyOrders';
import DeliveryAddresses from './pages/dashboard/DeliveryAddresses';
import AccountSettings from './pages/dashboard/AccountSettings';

import AdminLogin from './pages/admin/AdminLogin';
import AdminDashboard from './pages/admin/AdminDashboard';
import UserManagement from './pages/admin/UserManagement';
import InstitutionManagement from './pages/admin/InstitutionManagement';
import OrderManagement from './pages/admin/OrderManagement';
import PrintingManagement from './pages/admin/PrintingManagement';
import DispatchManagement from './pages/admin/DispatchManagement';
import PaymentManagement from './pages/admin/PaymentManagement';
import SalesReports from './pages/admin/SalesReports';
import ServiceManagement from './pages/admin/ServiceManagement';
import TemplateManagement from './pages/admin/TemplateManagement';
import PricingManagement from './pages/admin/PricingManagement';
import WebsiteContentManagement from './pages/admin/WebsiteContentManagement';
import EnquiryManagement from './pages/admin/EnquiryManagement';

function ProtectedRoute({ children }) {
  const { currentUser } = useAuth();
  const location = useLocation();

  if (!currentUser) {
    return <Navigate to="/login" state={{ from: location.pathname }} replace />;
  }

  return children;
}

function AdminProtectedRoute({ children }) {
  const { adminSession } = useAdmin();
  const location = useLocation();

  if (!adminSession) {
    return <Navigate to="/admin/login" state={{ from: location.pathname }} replace />;
  }

  return children;
}

export default function App() {
  useEffect(() => {
    AOS.init({
      duration: 650,
      once: true,
      easing: 'ease-out-cubic',
      offset: 40,
    });

    const preventWheelZoom = (e) => {
      if (e.ctrlKey || e.metaKey) {
        e.preventDefault();
      }
    };

    const preventKeyZoom = (e) => {
      if ((e.ctrlKey || e.metaKey) && ['+', '-', '=', '0'].includes(e.key)) {
        e.preventDefault();
      }
    };

    window.addEventListener('wheel', preventWheelZoom, { passive: false });
    window.addEventListener('keydown', preventKeyZoom);
    return () => {
      window.removeEventListener('wheel', preventWheelZoom);
      window.removeEventListener('keydown', preventKeyZoom);
    };
  }, []);

  return (
    <AdminProvider>
      <AuthProvider>
        <BrowserRouter>
          <Routes>
            {/* Public & User Auth Routes */}
            <Route element={<MainLayout />}>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/services" element={<Services />} />
              <Route path="/templates" element={<Templates />} />
              <Route path="/pricing" element={<Pricing />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/signup" element={<Register />} />
              <Route path="/forgot-password" element={<ForgotPassword />} />
              <Route path="/privacy-policy" element={<PrivacyPolicy />} />
              <Route path="/terms-and-conditions" element={<TermsAndConditions />} />
              <Route path="/refund-policy" element={<RefundPolicy />} />
              <Route path="/shipping-policy" element={<ShippingPolicy />} />
            </Route>

            {/* Protected User Account Dashboard */}
            <Route
              path="/dashboard"
              element={
                <ProtectedRoute>
                  <DashboardLayout />
                </ProtectedRoute>
              }
            >
              <Route index element={<DashboardOverview />} />
              <Route path="profile" element={<MyProfile />} />
              <Route path="saved-cards" element={<SavedCards />} />
              <Route path="generate" element={<GenerateIDCards />} />
              <Route path="templates" element={<Templates />} />
              <Route path="orders" element={<MyOrders />} />
              <Route path="addresses" element={<DeliveryAddresses />} />
              <Route path="settings" element={<AccountSettings />} />
            </Route>

            {/* Admin Authentication */}
            <Route path="/admin/login" element={<AdminLogin />} />

            {/* Protected Admin Control Centre */}
            <Route
              path="/admin"
              element={
                <AdminProtectedRoute>
                  <AdminLayout />
                </AdminProtectedRoute>
              }
            >
              <Route index element={<AdminDashboard />} />
              <Route path="users" element={<UserManagement />} />
              <Route path="institutions" element={<InstitutionManagement />} />
              <Route path="orders" element={<OrderManagement />} />
              <Route path="printing" element={<PrintingManagement />} />
              <Route path="dispatch" element={<DispatchManagement />} />
              <Route path="payments" element={<PaymentManagement />} />
              <Route path="reports" element={<SalesReports />} />
              <Route path="services" element={<ServiceManagement />} />
              <Route path="templates" element={<TemplateManagement />} />
              <Route path="pricing" element={<PricingManagement />} />
              <Route path="content" element={<WebsiteContentManagement />} />
              <Route path="enquiries" element={<EnquiryManagement />} />
            </Route>

            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </BrowserRouter>
      </AuthProvider>
    </AdminProvider>
  );
}
