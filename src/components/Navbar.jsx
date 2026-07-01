import React, { useState, useEffect, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ShoppingCart,
  User,
  Search,
  Menu,
  X,
  MapPin,
  Truck,
  Tag,
  LogOut,
  ChevronDown,
  ShoppingBag,
  Heart,
  Zap,
} from "lucide-react";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext.jsx";
import categoryStructure from "../data/categoryStructure";
import { useSelector } from "react-redux";
import logo from "../img/image.jpeg"

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const { currentuser } = useSelector((state) => state.user);
  const [user, setUser] = useState(null);
  const [activeDropdown, setActiveDropdown] = useState(null);

  const menuRef = useRef(null);
  const navigate = useNavigate();

  const { getCartCount } = useCart();
  const { wishlistCount } = useWishlist();
  const cartCount = getCartCount();

  const mainCategories = [
    { name: "Web Themes & Templates", hasDropdown: true },
    { name: "Code", hasDropdown: true },
    { name: "Video", hasDropdown: true },
    { name: "Audio", hasDropdown: true },
    { name: "Graphics", hasDropdown: true },
    { name: "Photos", hasDropdown: true },
    { name: "3D Files", hasDropdown: true },
    { name: "AI Tools & Unlimited Stock Assets", hasDropdown: false },
    { name: "App Studio", hasDropdown: true },
    { name: "Hot Sales", hasDropdown: true },
    
  ];

  /* ---------- USER CHECK ---------- */
  useEffect(() => {
    const storedUser = localStorage.getItem("homemart_user");
    if (storedUser) setUser(JSON.parse(storedUser));
  }, []);

  /* ---------- CLOSE DROPDOWN ON OUTSIDE CLICK ---------- */
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setActiveDropdown(null);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/products?search=${searchQuery}`);
      setSearchQuery("");
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("homemart_user");
    navigate("/");
  };

  const handleSubcategoryClick = (category, subcategory, item) => {
    setActiveDropdown(null);
    if (category === "Web Themes & Templates") {
      navigate(`/templates?category=${encodeURIComponent(category)}&subcategory=${encodeURIComponent(subcategory)}&type=${encodeURIComponent(item)}`);
    } else if (category === "Code") {
      navigate(`/code?category=${encodeURIComponent(category)}&subcategory=${encodeURIComponent(subcategory)}&type=${encodeURIComponent(item)}`);
    } else if (category === "Video") {
      navigate(`/video?category=${encodeURIComponent(category)}&subcategory=${encodeURIComponent(subcategory)}&type=${encodeURIComponent(item)}`);
    } else if (category === "Audio") {
      navigate(`/audio?category=${encodeURIComponent(category)}&subcategory=${encodeURIComponent(subcategory)}&type=${encodeURIComponent(item)}`);
    } else if (category === "Graphics") {
      navigate(`/graphics?category=${encodeURIComponent(category)}&subcategory=${encodeURIComponent(subcategory)}&type=${encodeURIComponent(item)}`);
    } else if (category === "Photos") {
      navigate(`/photos?category=${encodeURIComponent(category)}&subcategory=${encodeURIComponent(subcategory)}&type=${encodeURIComponent(item)}`);
    } else if (category === "3D Files") {
      navigate(`/3d-files?category=${encodeURIComponent(category)}&subcategory=${encodeURIComponent(subcategory)}&type=${encodeURIComponent(item)}`);
    } else if (category === "App Studio") {
      navigate(`/app-studio?category=${encodeURIComponent(category)}&subcategory=${encodeURIComponent(subcategory)}&type=${encodeURIComponent(item)}`);
    } else if (category === "Hot Sales") {
      navigate(`/hot-sales?category=${encodeURIComponent(category)}&subcategory=${encodeURIComponent(subcategory)}&type=${encodeURIComponent(item)}`);
    } else {
      navigate(
        `/products?category=${category}&subcategory=${subcategory}&type=${item}`,
      );
    }
  };

  return (
    <nav
      ref={menuRef}
      style={{
        backgroundColor: "#ffffff",
        borderBottomColor: "#FFD700",
        borderTopColor: "#0f62fe",
      }}
      className="shadow-md sticky top-0 z-[100] font-[Poppins] border-b border-t"
    >

      {/* -------- LOGO & SEARCH -------- */}
      <div className="container mx-auto px-4 py-3 flex justify-between items-center">
        {/* LOGO */}
        <Link
          to="/"
          onClick={() => {
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
          className="flex items-center gap-3 focus:outline-none"
        >
          <div
            style={{ background: "#FFD700" }}
            className="w-10 h-10 rounded-xl flex items-center justify-center shadow-lg "
          >
            <img src={logo} alt="Logo" className="w-10 h-10 rounded-lg" />
          </div>
          <div className="flex flex-col">
            <h1 className="text-lg md:text-2xl font-bold tracking-tight leading-none">
              <span style={{ color: "#000000" }}>MANGO</span>
              <span style={{ color: "#FFD700" }}> BITE</span>
            </h1>
            <span
              style={{ color: "#555555" }}
              className="text-[8px] md:text-[10px] font-medium tracking-wider uppercase"
            >
              Taare Zameen Par
            </span>
          </div>
        </Link>

        {/* SEARCH */}
        <form onSubmit={handleSearch} className="hidden md:block w-1/2">
          <div className="relative">
            <input
              style={{
                backgroundColor: "#ffffff",
                borderColor: "#0f62fe",
                color: "#111111",
              }}
              className="w-full px-4 py-2.5 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FFD700] placeholder-[#888888] border"
              placeholder="Search products..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <Search
              size={18}
              style={{ color: "#0f62fe" }}
              className="absolute right-3 top-1/2 -translate-y-1/2"
            />
          </div>
        </form>

        {/* RIGHT ACTIONS */}
        <div className="flex items-center gap-3 md:gap-6 text-sm font-medium">
          {/* WISHLIST */}
          <Link
            to="/wishlist"
            style={{ color: "#000000" }}
            className="flex items-center gap-2 font-medium leading-none
                       hover:text-[#0f62fe] transition-all duration-300
                       focus:outline-none focus-visible:outline-none"
          >
            <Heart size={20} className="shrink-0" />
            <span className="hidden lg:inline">Wishlist</span>
            {wishlistCount > 0 && (
              <span
                style={{ backgroundColor: "#FFD700", color: "#000000" }}
                className="ml-1 text-xs px-2 rounded-full font-bold"
              >
                {wishlistCount}
              </span>
            )}
          </Link>

          {/* CART */}
          <Link
            to="/cart"
            onClick={() => {
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            style={{ color: "#000000" }}
            className="flex items-center gap-2 font-medium leading-none
                       hover:text-[#0f62fe] transition-all duration-300
                       focus:outline-none focus-visible:outline-none"
          >
            <ShoppingCart size={20} className="shrink-0" />
            <span className="hidden lg:inline">Cart</span>
            {cartCount > 0 && (
              <span
                style={{ backgroundColor: "#FFD700", color: "#000000" }}
                className="ml-1 text-xs px-2 rounded-full font-bold"
              >
                {cartCount}
              </span>
            )}
          </Link>

          {/* LOGIN / LOGOUT */}
          {currentuser ? (
            <Link to="/profile">
              <img
                className="rounded-full w-10 h-10 mr-5 sm:mr-0 hover:cursor-pointer"
                src={
                  "https://www.svgrepo.com/show/384670/account-avatar-profile-user.svg"
                }
                alt="profile"
              />
            </Link>
          ) : (
            <Link
              to="/login"
              style={{ backgroundColor: "#0f62fe", color: "#ffffff" }}
              className="flex items-center gap-2 font-semibold leading-none
                         px-3 py-2 md:px-5 md:py-2.5 rounded-lg border border-[#FFD700]
                         transition-all duration-300 hover:bg-[#FFD700] hover:text-[#000000]"
            >
              <User size={18} className="md:hidden" />
              <span className="hidden md:inline">Sign In</span>
            </Link>
          )}

          {/* MOBILE MENU */}
          <button
            style={{ color: "#000000" }}
            className="md:hidden focus:outline-none"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {/* -------- CATEGORY MENU (DESKTOP) -------- */}
      <div
        style={{ backgroundColor: "#ffffff", borderTopColor: "#FFD700" }}
        className="border-t hidden md:block"
      >
        <div className="container mx-auto px-4 flex justify-center items-center gap-6 py-2.5">
          {mainCategories.map((category, index) => (
            <div key={category.name} className="relative">
              <button
                onClick={() => {
                  if (category.hasDropdown) {
                    setActiveDropdown(
                      activeDropdown === category.name ? null : category.name,
                    );
                  } else {
                    if (category.name === "AI Tools & Unlimited Stock Assets") {
                      navigate(`/ai-tools?category=${encodeURIComponent(category.name)}`);
                    } else {
                      navigate(`/products?category=${category.name}`);
                    }
                  }
                }}
                style={{ color: "#111111" }}
                className="flex items-center gap-1 text-sm font-medium
                           hover:text-[#0f62fe]
                           transition-all duration-200 focus:outline-none"
              >
                {category.name}
                {category.hasDropdown && (
                  <ChevronDown size={14} className="shrink-0" />
                )}
              </button>

              {activeDropdown === category.name &&
                categoryStructure[category.name] && (
                  <div
                    style={{ backgroundColor: "#ffffff", borderColor: "#FFD700" }}
                    className={`absolute top-full mt-2 border rounded-xl shadow-2xl z-50 ${index > 5 ? 'right-0' : 'left-0'} ${Object.keys(categoryStructure[category.name].subcategories).length === 2 ? 'min-w-[480px]' : 'min-w-[700px]'}`}
                  >
                    <div className={`grid gap-6 p-6 ${Object.keys(categoryStructure[category.name].subcategories).length === 2 ? 'grid-cols-2' : 'grid-cols-3'}`}>
                      {Object.entries(
                        categoryStructure[category.name].subcategories,
                      ).map(([sub, data]) => (
                        <div key={sub}>
                          <h3
                            style={{ color: "#0f62fe", backgroundColor: "#FFF4BF" }}
                            className="font-semibold mb-3 uppercase tracking-wider text-xs px-3 py-1.5 rounded border border-[#FFD700]/60 shadow-sm"
                          >
                            {sub}
                          </h3>
                          {data.items.map((item) => (
                            <button
                              key={item}
                              onClick={() =>
                                handleSubcategoryClick(category.name, sub, item)
                              }
                              style={{ color: "#111111" }}
                              className="block w-full text-left text-sm py-1.5 hover:text-[#0f62fe] hover:translate-x-1 transition-all duration-200"
                            >
                              {item}
                            </button>
                          ))}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
            </div>
          ))}
        </div>
      </div>

      {/* -------- MOBILE MENU PANEL -------- */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-t border-[#FFD700] absolute w-full left-0 shadow-lg top-full z-50">
          <div className="flex flex-col p-4 max-h-[80vh] overflow-y-auto">
            {/* Search for mobile */}
            <form onSubmit={handleSearch} className="mb-4 relative">
              <input
                className="w-full px-4 py-2 border border-[#0f62fe] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FFD700]"
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <button type="submit" className="absolute right-3 top-1/2 -translate-y-1/2 text-[#0f62fe]">
                <Search size={18} />
              </button>
            </form>
            
            {mainCategories.map((category) => (
              <div key={category.name} className="border-b border-gray-100 py-2">
                <button
                  type="button"
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    if (category.hasDropdown) {
                      setActiveDropdown(
                        activeDropdown === category.name ? null : category.name,
                      );
                    } else {
                      setIsMenuOpen(false);
                      if (category.name === "AI Tools & Unlimited Stock Assets") {
                        navigate(`/ai-tools?category=${encodeURIComponent(category.name)}`);
                      } else {
                        navigate(`/products?category=${category.name}`);
                      }
                    }
                  }}
                  className="w-full flex justify-between items-center font-medium text-[#111111] py-2"
                >
                  {category.name}
                  {category.hasDropdown && <ChevronDown size={16} className={`transform transition-transform ${activeDropdown === category.name ? 'rotate-180' : ''}`} />}
                </button>
                
                {/* Mobile Subcategories */}
                {category.hasDropdown && activeDropdown === category.name && categoryStructure[category.name] && (
                  <div className="pl-4 mt-2 space-y-4 pb-2 bg-gray-50 p-3 rounded-lg">
                    {Object.entries(categoryStructure[category.name].subcategories).map(([sub, data]) => (
                      <div key={sub}>
                        <h4 className="text-xs font-bold text-[#0f62fe] uppercase tracking-wider mb-2">{sub}</h4>
                        <div className="flex flex-col gap-2 pl-2 border-l-2 border-gray-200">
                          {data.items.map(item => (
                            <button
                              key={item}
                              onClick={() => {
                                setIsMenuOpen(false);
                                handleSubcategoryClick(category.name, sub, item);
                              }}
                              className="text-left text-sm text-gray-600 hover:text-[#0f62fe] pl-2"
                            >
                              {item}
                            </button>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
