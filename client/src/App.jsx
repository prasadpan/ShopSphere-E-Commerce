
import { Routes, Route } from "react-router-dom";

import CustomerLayout from "./layouts/CustomerLayout";
import AdminLayout from "./layouts/AdminLayout";
import ProtectedRoute from "./components/ProtectedRoute";

// Customer Pages
import Home from "./pages/Home";
import Products from "./pages/Products";
import ProductDetails from "./pages/ProductDetails";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Cart from "./pages/Cart";
import Wishlist from "./pages/Wishlist";
import PlaceOrder from "./pages/PlaceOrder";
import OrderSuccess from "./pages/OrderSuccess";
import OrderHistory from "./pages/OrderHistory";

// Admin Pages
import AdminDashboard from "./pages/Admin/AdminDashboard";
import ProductsManagement from "./pages/Admin/ProductsManagement";
import CategoriesManagement from "./pages/Admin/CategoriesManagement";
import OrdersManagement from "./pages/Admin/OrdersManagement";
import CustomersManagement from "./pages/Admin/CustomersManagement";
import InventoryManagement from "./pages/Admin/InventoryManagement";

function App() {
  return (
    <Routes>

      {/* Customer Routes */}
      <Route element={<CustomerLayout><Home /></CustomerLayout>} path="/" />
      <Route element={<CustomerLayout><Products /></CustomerLayout>} path="/products" />
      <Route element={<CustomerLayout><ProductDetails /></CustomerLayout>} path="/products/:id" />
      <Route element={<CustomerLayout><Login /></CustomerLayout>} path="/login" />
      <Route element={<CustomerLayout><Register /></CustomerLayout>} path="/register" />
      <Route element={<CustomerLayout><Cart /></CustomerLayout>} path="/cart" />
      <Route element={<CustomerLayout><Wishlist /></CustomerLayout>} path="/wishlist" />
      <Route
        path="/place-order"
        element={
          <ProtectedRoute>
            <CustomerLayout><PlaceOrder /></CustomerLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/order-success"
        element={
          <ProtectedRoute>
            <CustomerLayout><OrderSuccess /></CustomerLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/order-history"
        element={
          <ProtectedRoute>
            <CustomerLayout><OrderHistory /></CustomerLayout>
          </ProtectedRoute>
        }
      />

      {/* Admin Routes */}
      <Route
        path="/admin/dashboard"
        element={
          <ProtectedRoute adminOnly>
            <AdminLayout><AdminDashboard /></AdminLayout>
          </ProtectedRoute>
        }
      />

      <Route
        path="/admin/products"
        element={
          <ProtectedRoute adminOnly>
            <AdminLayout><ProductsManagement /></AdminLayout>
          </ProtectedRoute>
        }
      />

      <Route
        path="/admin/categories"
        element={
          <ProtectedRoute adminOnly>
            <AdminLayout><CategoriesManagement /></AdminLayout>
          </ProtectedRoute>
        }
      />

      <Route
        path="/admin/orders"
        element={
          <ProtectedRoute adminOnly>
            <AdminLayout><OrdersManagement /></AdminLayout>
          </ProtectedRoute>
        }
      />

      <Route
        path="/admin/customers"
        element={
          <ProtectedRoute adminOnly>
            <AdminLayout><CustomersManagement /></AdminLayout>
          </ProtectedRoute>
        }
      />

      <Route
        path="/admin/inventory"
        element={
          <ProtectedRoute adminOnly>
            <AdminLayout><InventoryManagement /></AdminLayout>
          </ProtectedRoute>
        }
      />

    </Routes>
  );
}

export default App;
