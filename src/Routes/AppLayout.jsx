import React from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  useLocation,
} from "react-router-dom";
import { Toaster } from "react-hot-toast";
import { CartProvider } from "../context/CartContext.jsx";
import { WishlistProvider } from "../context/WishListContext.jsx";
import Navbar from "../components/Navbar.jsx";
import Footer from "../components/Footer.jsx";
import HomePage from "../pages/HomePage.jsx";
import ProductsPage from "../pages/ProductsPage.jsx";
import ProductDetailPage from "../pages/ProductDetailPage.jsx";
import CartPage from "../pages/CartPage.jsx";
import LoginPage from "../pages/LoginPage.jsx";
import RegisterPage from "../pages/RegisterPage.jsx";
import ProfilePage from "../pages/ProfilePage.jsx";
import WishlistPage from "../pages/WishlistPage.jsx";
import SettingsPage from "../pages/SettingsPage.jsx";
import MyOrdersPage from "../pages/MyOrdersPage.jsx";
import CategoriesPage from "../pages/CategoriesPage.jsx";
import ComingSoonPage from "../pages/ComingSoonPage.jsx";
import SellerOnboarding from "../pages/SellerOnboarding.jsx";
import "../index.css";
import CheckoutPage from "../pages/CheckoutPage.jsx";
import PrivateRouter from "../components/PrivateRouter.jsx";
import PaymentPending from "../pages/PaymentPending.jsx";
import OrderSuccess from "../components/OrderSuccess.jsx";
import TemplatesLandingPage from "../pages/TemplatesLandingPage.jsx";
import CodeLandingPage from "../pages/CodeLandingPage.jsx";
import VideoLandingPage from "../pages/VideoLandingPage.jsx";
import AudioLandingPage from "../pages/AudioLandingPage.jsx";
import GraphicsLandingPage from "../pages/GraphicsLandingPage.jsx";
import PhotosLandingPage from "../pages/PhotosLandingPage.jsx";
import ThreeDFilesLandingPage, { AIToolsLandingPage, AppStudioLandingPage, HotSalesLandingPage } from "../pages/ExtraLandingPages.jsx";

//import admin layout and pages
import AdminLayout from "../pages/admin/AdminLayout.jsx";
import AdminDashboard from "../pages/admin/AdminDashboard";
import CustomerList from "../pages/admin/CustomerList";
import OrderManagement from "../pages/admin/OrderManagement";
import Addproducts from "../pages/admin/Addproducts";
import Categories from "../pages/admin/Categories";
import Orderslist from "../pages/admin/Orderslist";
import OrderDetail from "../pages/admin/OrderDetail.jsx";
import OrderItemsDetails from "../pages/admin/OrderItemsDetails.jsx";
import AdminSellerOnboarding from "../pages/admin/AdminSellerOnboarding.jsx";
import RoleBasedRoute from "./RoleBasedRoute.jsx";
import SetPassword from "../components/SetPassword.jsx";
import SellerOrderManagement from "../pages/Seller/SellerOrderManagement.jsx";
import SellerDashboard from "../pages/Seller/SellerDashboard.jsx";
import SellerLayout from "../pages/Seller/SellerLayout.jsx";
import SellerCustomerList from "../pages/Seller/SellerCustomerList.jsx";
import SellerOrderslist from "../pages/Seller/SellerOrderslist.jsx";
import SellerAddproducts from "../pages/Seller/SellerAddproducts.jsx";
import SellerCategories from "../pages/Seller/SellerCategories.jsx";
import SellerOrderDetail from "../pages/Seller/SellerOrderDetail.jsx";
import SellerOrderItemsDetails from "../pages/Seller/SellerOrderItemsDetails.jsx";

export default function AppLayout() {
  const location = useLocation();

  const hideLayout =
    location.pathname === "/order-success" ||
    location.pathname === "/order-failure" ||
    location.pathname === "/payment-pending" ||
    location.pathname === "/login" ||
    location.pathname === "/set-password" ||
    location.pathname === "/register" ||
    location.pathname === "/seller-onboarding" ||
    location.pathname === "/admin" ||
    location.pathname === "/admin/dashboard" ||
    location.pathname === "/admin/orders" ||
    location.pathname === "/admin/add-products" ||
    location.pathname === "/admin/categories" ||
    location.pathname === "/admin/customers" ||
    location.pathname === "/admin/orderlist" ||
    location.pathname === "/admin/orderdetails" ||
    location.pathname === "/admin/seller/onboarding" ||
    
    location.pathname === "/admin/orderitemdetails";
  // /admin/orderdetails
  // console.log(hideLayout);
  return (
    <CartProvider>
      <WishlistProvider>
        <div className="flex flex-col min-h-screen">
          {!hideLayout && <Navbar />}
          <main className="flex-1">
            <Routes>
              <Route path="/login" element={<LoginPage />} />
              <Route path="/register" element={<RegisterPage />} />
              <Route path="/seller-onboarding" element={<SellerOnboarding />} />
              <Route path="/" element={<HomePage />} />
              <Route path="/set-password" element={<SetPassword />} />

              {/* Public Routes from Navbar */}
              <Route path="/products" element={<ProductsPage />} />
              <Route path="/product/:id" element={<ProductDetailPage />} />
              <Route path="/cart" element={<CartPage />} />
              <Route path="/wishlist" element={<WishlistPage />} />
              <Route path="/categories" element={<CategoriesPage />} />
              <Route path="/coming-soon" element={<ComingSoonPage />} />
              <Route path="/templates" element={<TemplatesLandingPage />} />
              <Route path="/code" element={<CodeLandingPage />} />
              <Route path="/video" element={<VideoLandingPage />} />
              <Route path="/audio" element={<AudioLandingPage />} />
              <Route path="/graphics" element={<GraphicsLandingPage />} />
              <Route path="/photos" element={<PhotosLandingPage />} />
              <Route path="/3d-files" element={<ThreeDFilesLandingPage />} />
              <Route path="/ai-tools" element={<AIToolsLandingPage />} />
              <Route path="/app-studio" element={<AppStudioLandingPage />} />
              <Route path="/hot-sales" element={<HotSalesLandingPage />} />

              <Route element={<RoleBasedRoute allowedRoles={["User" ]} />}>
                {/* <Route path="/" element={<HomePage />} /> */}
                <Route path="/checkout" element={<CheckoutPage />} />
                <Route element={<PrivateRouter />}>
                  <Route path="/profile" element={<ProfilePage />} />
                </Route>
                <Route path="/settings" element={<SettingsPage />} />
                <Route path="/orders" element={<MyOrdersPage />} />
                <Route path="/payment-pending" element={<PaymentPending />} />
                <Route path="/order-success" element={<OrderSuccess />} />
              </Route>
              {/* Admin Routes */}
              <Route element={<RoleBasedRoute allowedRoles={["Admin"]} />}>
                <Route path="/admin" element={<AdminLayout />}>
                  <Route index element={<AdminDashboard />} />
                  <Route path="dashboard" element={<AdminDashboard />} />
                  <Route path="orders" element={<OrderManagement />} />
                  <Route path="add-products" element={<Addproducts />} />
                  <Route path="categories" element={<Categories />} />
                  <Route path="customers" element={<CustomerList />} />
                  <Route path="orderlist" element={<Orderslist />} />
                  <Route path="orderdetails" element={<OrderDetail />} />
                  <Route
                    path="orderitemdetails"
                    element={<OrderItemsDetails />}
                  />
                  <Route
                    path="seller/onboarding"
                    element={<AdminSellerOnboarding />}
                  />
                </Route>
              </Route>

              {/* Seller Routes */}
              <Route element={<RoleBasedRoute allowedRoles={["Seller"]} />}>
                <Route path="/seller" element={<SellerLayout />}>
                  <Route index element={<SellerDashboard />} />
                  <Route path="dashboard" element={<SellerDashboard />} />
                  <Route path="orders" element={<SellerOrderManagement />} />
                  <Route path="add-products" element={<SellerAddproducts />} />
                  <Route path="categories" element={<SellerCategories />} />
                  <Route path="customers" element={<SellerCustomerList />} />
                  <Route path="orderlist" element={<SellerOrderslist />} />
                  <Route path="orderdetails" element={<SellerOrderDetail />} />
                  <Route
                    path="orderitemdetails"
                    element={<SellerOrderItemsDetails />}
                  />
                  <Route
                    path="seller/onboarding"
                    element={<AdminSellerOnboarding />}
                  />
                </Route>
              </Route>


            </Routes>
          </main>
          {!hideLayout && <Footer />}
        </div>
        <Toaster position="top-center" />
      </WishlistProvider>
    </CartProvider>
  );
}
