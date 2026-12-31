import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext.jsx';
import DashboardLayout from './layouts/DashboardLayout';
import StoreLayout from './layouts/StoreLayout';
import Overview from './pages/dashboard/Overview';  
import Transactions from './pages/dashboard/Transactions';
import Profile from './pages/dashboard/Profile';
import Users from './pages/dashboard/Users';
import Assistant from './pages/dashboard/Assistant';
import MenuDetail from './pages/store/MenuDetail';
import Checkout from './pages/store/Checkout';
import Products from './pages/dashboard/Products';
import POS from './pages/dashboard/POS';
import Home from './pages/public/Home';
import MenuCatalog from './pages/public/MenuCatalog';
import Login from './pages/Login';
import { RequireAuth, RequireRole } from './components/auth/RequireAuth';
import { ToastProvider } from './components/common/Toast';

function App() {
  return (
    <AuthProvider>
      <ToastProvider>
        <Router>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/menu" element={<MenuCatalog />} />
            <Route path="/login" element={<Login />} />
            <Route element={<StoreLayout />}>
              <Route path="menu/:id" element={<MenuDetail />} />
              <Route path="checkout" element={<Checkout />} />
            </Route>
            <Route element={<RequireAuth />}>
              <Route path="/dashboard" element={<DashboardLayout />}>
                <Route index element={<Overview />} />
                <Route path="transactions" element={<Transactions />} />
                <Route path="products" element={<Products />} />
                <Route path="pos" element={<POS />} />
                <Route path="profile" element={<Profile />} />
                <Route path="assistant" element={<Assistant />} />
                <Route element={<RequireRole roles={['ADMIN']} />}>
                  <Route path="users" element={<Users />} />
                </Route>
              </Route>
            </Route>
          </Routes>
        </Router>
      </ToastProvider>
    </AuthProvider>
  );
}

export default App;