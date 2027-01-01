import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import MobileFrame from './components/MobileFrame';
import Splash from './pages/Splash';
import Login from './pages/Login';
import Home from './pages/Home';
import SelectTemplate from './pages/SelectTemplate';
import UploadTemplate from './pages/UploadTemplate';
import CustomizeTemplate from './pages/CustomizeTemplate';
import EnterDetails from './pages/EnterDetails';
import PreviewCard from './pages/PreviewCard';
import GeneratedCards from './pages/GeneratedCards';
import Cart from './pages/Cart';
import Payment from './pages/Payment';
import OrderSuccess from './pages/OrderSuccess';
import MyOrders from './pages/MyOrders';
import OrderDetails from './pages/OrderDetails';
import Profile from './pages/Profile';

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter basename={import.meta.env.BASE_URL}>
        <MobileFrame>
          <Routes>
            <Route path="/" element={<Splash />} />
            <Route path="/login" element={<Login />} />
            <Route path="/home" element={<Home />} />
            <Route path="/templates" element={<SelectTemplate />} />
            <Route path="/upload-template" element={<UploadTemplate />} />
            <Route path="/customize" element={<CustomizeTemplate />} />
            <Route path="/enter-details" element={<EnterDetails />} />
            <Route path="/preview-card" element={<PreviewCard />} />
            <Route path="/generated-cards" element={<GeneratedCards />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/payment" element={<Payment />} />
            <Route path="/order-success" element={<OrderSuccess />} />
            <Route path="/orders" element={<MyOrders />} />
            <Route path="/orders/:id" element={<OrderDetails />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </MobileFrame>
      </BrowserRouter>
    </AppProvider>
  );
}
