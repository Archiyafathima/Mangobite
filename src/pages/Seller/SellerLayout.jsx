import { Outlet, Link, useLocation, NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  Users,
  ShoppingBag,
  ShoppingBasket,
  PackagePlus,
  Package,
  LogOut,
  Store,
  UserCheck,
} from "lucide-react";

import { Menu } from "antd";

const SellerLayout = () => {
  const location = useLocation();

  return (
    <div className="flex min-h-screen bg-gray-100">
      {/* {left side bar} */}
      <aside
        className="w-[250px] bg-white shadow-md p-4"
        currentPath={location.pathname}
      >
        <Link to="/">
          <div className="flex items-center mb-5 space-x-2">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-500 to-yellow-500 flex items-center justify-center">
              <ShoppingBag className="text-white shrink-0" size={20} />
            </div>
            <h1 className="text-2xl font-semibold tracking-wide leading-none">
              <span className="text-primary">HOME</span>
              <span className="text-secondary">MART</span>
            </h1>
          </div>
        </Link>
        {/* Menu list here    */}

        <Menu
          mode="inline"
          selectedKeys={[location.pathname]}
          defaultOpenKeys={["orders"]}
          className="border-none"
        >
          <Menu.Item
            key="/seller/dashboard"
            icon={<LayoutDashboard size={18} />}
          >
            <Link to="/seller/dashboard">Dashboard</Link>
          </Menu.Item>

          <Menu.Item
            key="/seller/categories"
            icon={<ShoppingBasket size={18} />}
          >
            <Link to="/seller/categories">Categories</Link>
          </Menu.Item>

          <Menu.Item key="/seller/customers" icon={<Users size={18} />}>
            <Link to="/seller/customers">Customers</Link>
          </Menu.Item>

          {/* <Menu.SubMenu
            key="orders"
            icon={<Package size={18} />}
            title="Order Management"
          >
            <Menu.Item key="/admin/orderlist" icon={<Package size={16} />}>
              <Link to="/admin/orderlist">Orders</Link>
            </Menu.Item>

            <Menu.Item key="/admin/orders" icon={<ShoppingBag size={16} />}>
              <Link to="/admin/orders">Orders List</Link>
            </Menu.Item>
          </Menu.SubMenu> */}

          <Menu.Item key="/seller/orders" icon={<ShoppingBag size={16} />}>
            <Link to="/seller/orders">Orders</Link>
          </Menu.Item>

          <Menu.Item key="/seller/add-products" icon={<PackagePlus size={18} />}>
            <Link to="/seller/add-products">Add Products</Link>
          </Menu.Item>
          
          {/* <Menu.SubMenu
            key="seller"
            icon={<Store size={18} />}
            title="Seller"
          >
            <Menu.Item key="/admin/seller/onboarding" icon={<UserCheck size={16} />}>
              <Link to="/admin/seller/onboarding">Onboarding</Link>
            </Menu.Item>
          </Menu.SubMenu> */}

          <Menu.Item key="/login" icon={<LogOut size={18} />} danger>
            <Link to="/login">Exit</Link>
          </Menu.Item>
        </Menu>
      </aside>
      {/* main content area */}
      <main className="flex-1">
        <div className="p-3 md:p-4 lg:p-5">
          <header className="p-3 bg-white rounded-md mb-4 shadow-sm font-semibold text-black">
            <h1>Seller Dashboard</h1>
          </header>
          <Outlet />
        </div>
      </main>
    </div>
  );
};

export default SellerLayout;
