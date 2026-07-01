import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { ChevronLeft, ChevronRight, Sparkles, ArrowRight } from "lucide-react";
import ProductCard from "../components/ProductCard";
import productDatabase from "../data/products";

const MOCK_PRODUCTS = {
  weeklyBestsellers: [
    { id: 101, title: "Perfex - Powerful Open Source CRM", author: "MSTdev", category: "Project Management", price: 65, sales: "25.5K", rating: 4.8, image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=800" },
    { id: 102, title: "MagicAI - OpenAI Content, Text, Image, Video", author: "LiquidThemes", category: "PHP Scripts", price: 39, sales: "9.3K", rating: 4.9, image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=800" },
    { id: 103, title: "Ventura - Ventura Capital And Startup Funding", author: "ViserLab", category: "Help And Support", price: 69, sales: "19", rating: 4.5, image: "https://images.unsplash.com/photo-1553729459-efe14ef6055d?q=80&w=800" },
    { id: 104, title: "Live Chat - Floating Ajax Live Chat with AI", author: "botble", category: "Add Ons", price: 29, sales: "13", rating: 4.7, image: "https://images.unsplash.com/photo-1521791136064-7986c292321c?q=80&w=800" },
    { id: 117, title: "Finanza - Banking & Finance Script", author: "DevTeam", category: "Scripts", price: 59, sales: "5K+", rating: 4.8, image: "https://images.unsplash.com/photo-1550565118-3a14e8d0386f?q=80&w=800" },
    { id: 118, title: "EduLearn - LMS Platform", author: "CodeKing", category: "Education", price: 49, sales: "12K+", rating: 4.9, image: "https://images.unsplash.com/photo-1501504905252-473c47e087f8?q=80&w=800" },
  ],
  risingStars: [
    { id: 105, title: "AlTrade - AI Powered Digital Trading Platform", author: "ViserLab", category: "Project Management", price: 69, sales: "27", rating: 4.6, image: "https://images.unsplash.com/photo-1611974714405-b77da376ed3a?q=80&w=800" },
    { id: 106, title: "CareMate - On Demand Caregiver Hiring System", author: "ViserLab", category: "Miscellaneous", price: 39, sales: "21", rating: 4.4, image: "https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?q=80&w=800" },
    { id: 107, title: "PulseChat - OmniChannel AI Customer Service", author: "themesic", category: "Add Ons", price: 39, sales: "17", rating: 4.8, image: "https://images.unsplash.com/photo-1516321497487-e288fb19713f?q=80&w=800" },
    { id: 108, title: "SnapCart - Mobile-Focused Laravel eCommerce", author: "botble", category: "Shopping Carts", price: 39, sales: "11", rating: 4.5, image: "https://images.unsplash.com/photo-1557821552-17105176677c?q=80&w=800" },
    { id: 119, title: "CryptoDash - Crypto Portfolio Tracker", author: "BitDev", category: "Finance", price: 45, sales: "3K+", rating: 4.7, image: "https://images.unsplash.com/photo-1518546305927-5a555bb7020d?q=80&w=800" },
    { id: 120, title: "SocialFlow - SMM Panel Script", author: "SocialPro", category: "Marketing", price: 35, sales: "8K+", rating: 4.8, image: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?q=80&w=800" },
  ],
  newBestsellers: [
    { id: 109, title: "WhatsMarkSaaS - WhatsApp Marketing Tool", author: "corbitaltech", category: "Help And Support", price: 76, sales: "417", rating: 4.9, image: "https://images.unsplash.com/photo-1611746872915-64382b5c76da?q=80&w=800" },
    { id: 110, title: "Mentor LMS - Learning Management System", author: "ui-lib", category: "Project Management", price: 29, sales: "352", rating: 4.7, image: "https://images.unsplash.com/photo-1501504905252-473c47e087f8?q=80&w=800" },
    { id: 111, title: "eSIM - International eSIM Data Purchase", author: "ViserLab", category: "Help And Support", price: 49, sales: "246", rating: 4.6, image: "https://images.unsplash.com/photo-1620288627223-53302f4e8c74?q=80&w=800" },
    { id: 112, title: "Trustbob - Business Review And Rating Platform", author: "Vironeer", category: "Ratings And Charts", price: 69, sales: "237", rating: 4.8, image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=800" },
    { id: 121, title: "BookIt - Appointment Booking System", author: "SaaSPro", category: "Utilities", price: 39, sales: "1.5K+", rating: 4.7, image: "https://images.unsplash.com/photo-1506784983877-45594efa4cbe?q=80&w=800" },
    { id: 122, title: "QuickPos - Inventory & Sales System", author: "BizSolutions", category: "Business", price: 59, sales: "2K+", rating: 4.9, image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?q=80&w=800" },
  ],
  featuredProducts: [
    { id: 113, title: "UI Component Library", author: "DevBlocks", category: "UI Kits", price: 49, sales: "1.2K", rating: 4.8, image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=800" },
    { id: 114, title: "Astro - Modern Blog Template", author: "WebCraft", category: "Templates", price: 25, sales: "850", rating: 4.7, image: "https://images.unsplash.com/photo-1499951360447-b19be8fe80f5?q=80&w=800" },
    { id: 115, title: "Nexus - Admin Dashboard", author: "AdminPro", category: "Dashboards", price: 59, sales: "3.4K", rating: 4.9, image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=800" },
    { id: 116, title: "Vortex - Portfolio Theme", author: "DesignX", category: "Portfolios", price: 35, sales: "420", rating: 4.6, image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=800" },
    { id: 123, title: "Ocean - Photography Portfolio", author: "PhotoArt", category: "Portfolios", price: 29, sales: "1K+", rating: 4.8, image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?q=80&w=800" },
    { id: 124, title: "Skyline - Real Estate Script", author: "HouseHunt", category: "Scripts", price: 79, sales: "600+", rating: 4.9, image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?q=80&w=800" },
  ]
};

const ProductSection = ({ title, products }) => (
  <div className="mb-16">
    <div className="mb-8">
      <div className="flex items-center justify-between mb-3">
        <h2 className=" text-3xl md:text-4xl font-bold text-[#111111]">
          {title.split(' ')[0]}{" "}
          <span className="text-[#0f62fe]">
            {title.split(' ').slice(1).join(' ')}
          </span>
        </h2>
        <Link
          to="/products"
          className="text-[#0f62fe] hover:text-[#FFD700] font-semibold text-lg flex items-center gap-2"
        >
          View All <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
      <div className="w-24 h-1 bg-gradient-to-r from-[#0f62fe] to-[#FFD700] rounded-full"></div>
    </div>
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
      {products.map(product => (
        <ProductCard
          key={product.id}
          product={{
            ...product,
            productId: product.id,
            name: product.title,
            productImgUrl: product.image
          }}
        />
      ))}
    </div>
  </div>
);

const HomePage = () => {
  // State management
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);

  //console.log(products);
  //console.log(categories);

  // Elegant banner slides with refined design
  const bannerSlides = [
    {
      title: "E-Commerce Solution",
      subtitle: "Sell Smarter, Grow Faster",
      description:
        "Complete online store management platform for your business growth",
      discount: "Start Free Trial",
      image:
        "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=900",
      gradient: "from-blue-900/85 via-blue-800/75 to-yellow-500/65",
      accent: "#FFD700",
    },
    {
      title: "CRM Tuition Software",
      subtitle: "Manage Students Effortlessly",
      description:
        "Smart tuition center management with fees, attendance and performance tracking",
      discount: "30 Days Free",
      image:
        "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=800",
      gradient: "from-blue-900/85 via-blue-800/75 to-yellow-500/65",
      accent: "#FFD700",
    },
    {
      title: "HRM System",
      subtitle: "HR Made Simple & Powerful",
      description:
        "Complete human resource management — payroll, attendance, leave and more",
      discount: "Get Demo Now",
      image:
        "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=900",
      gradient: "from-blue-900/85 via-blue-800/75 to-yellow-500/65",
      accent: "#FFD700",
    },
    {
      title: "CRM Marketing",
      subtitle: "Convert Leads Into Customers",
      description:
        "Automate your marketing campaigns and manage customer relationships smartly",
      discount: "Free Consultation",
      image:
        "https://images.unsplash.com/photo-1533750349088-cd871a92f312?w=900",
      gradient: "from-blue-900/85 via-blue-800/75 to-yellow-500/65",
      accent: "#FFD700",
    },
    {
      title: "SMS Gateway",
      subtitle: "Reach Customers Instantly",
      description:
        "Bulk SMS platform for promotions, alerts and customer communication",
      discount: "Best Price Guaranteed",
      image:
        "https://images.unsplash.com/photo-1611746872915-64382b5c76da?w=900",
      gradient: "from-blue-900/85 via-blue-800/75 to-yellow-500/65",
      accent: "#FFD700",
    },
    {
      title: "AI Solutions",
      subtitle: "Future Technology Today",
      description:
        "Cutting-edge artificial intelligence tools to automate and scale your business",
      discount: "Explore Now",
      image: "https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=800",
      gradient: "from-blue-900/85 via-blue-800/75 to-yellow-500/65",
      accent: "#FFD700",
    },
  ];

  // Top Electronics Brands
  const topBrands = [
    {
      name: "Apple",
      logo: "https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?q=80&w=800",
      discount: "Up to 15% Off",
      gradient: "from-[#0f62fe]/85 via-[#0f62fe]/60 to-transparent",
    },
    {
      name: "Samsung",
      logo: "https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?q=80&w=800",
      discount: "Up to 20% Off",
      gradient: "from-[#0f62fe]/85 via-[#0f62fe]/60 to-transparent",
    },
    {
      name: "Sony",
      logo: "https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?q=80&w=800",
      discount: "Up to 25% Off",
      gradient: "from-[#0f62fe]/85 via-[#0f62fe]/60 to-transparent",
    },
    {
      name: "Dell",
      logo: "https://images.unsplash.com/photo-1593640408182-31c70c8268f5?q=80&w=800",
      discount: "Up to 30% Off",
      gradient: "from-[#0f62fe]/85 via-[#0f62fe]/60 to-transparent",
    },
  ];
  // Fetch data from Backend
  useEffect(() => {
    //fetchData();
    handlefetchProduct();
    handleCategoriesData();
    //setProducts(staticProducts);
  }, []);

  // useEffect(() => {
  //   //console.log("Products state updated:", products);
  // }, [products]);

  // const fetchData = async () => {
  //   try {
  //     // Load static data immediately
  //     setProducts(staticProducts);
  //     setCategories(staticCategories);
  //     setLoading(false);

  //     handleCategoriesData();

  //     // Try to fetch from backend in the background
  //     const [productsRes, categoriesRes] = await Promise.all([
  //       productAPI.getAll().catch(() => null),
  //       categoryAPI.getAll().catch(() => null),
  //     ]);

  //     // Only update if backend returns valid data
  //     if (productsRes && productsRes.data && productsRes.data.length > 0) {
  //       setProducts(productsRes.data.slice(0, 10));
  //     }

  //     if (
  //       categoriesRes &&
  //       categoriesRes.data &&
  //       categoriesRes.data.length > 0
  //     ) {
  //       setCategories(categoriesRes.data);
  //     }
  //   } catch (error) {
  //     console.log("Using static product data");
  //     setProducts(staticProducts);
  //     setCategories(staticCategories);
  //     setLoading(false);
  //   }
  // };

  const handleCategoriesData = async (e) => {
    try {
      const res = await fetch("/api/categories", {
        method: "GET",
      });

      const data = await res.json();
      //console.log(data);
      if (data.success == false) {
        console.log(data.errMessage);
        return;
      }
      setCategories(data);
    } catch (err) {
      console.log(err.message);
    }
  };

  const handlefetchProduct = async (e) => {
    try {
      setLoading(true);
      const res = await fetch("/api/products", {
        method: "GET",
      });
      const data = await res.json();

      if (data.success == false) {
        console.log(data.errMessage);
        setLoading(false);
        return;
      }
      //console.log("Data : ", data);
      setProducts(data);
      setLoading(false);
    } catch (err) {
      setLoading(false);
    }
  };

  // Banner carousel
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % bannerSlides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () =>
    setCurrentSlide((prev) => (prev + 1) % bannerSlides.length);
  const prevSlide = () =>
    setCurrentSlide(
      (prev) => (prev - 1 + bannerSlides.length) % bannerSlides.length,
    );

  return (
    <div
      className="min-h-screen"
      style={{
        background:
          "linear-gradient(180deg, #ffffff 0%, #f5f9ff 40%, #ffffff 100%)",
      }}
    >
      {/* Custom Fonts and Animations */}
      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }

        @keyframes slide-up {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        .animate-float {
          animation: float 6s ease-in-out infinite;
        }

        .animate-slide-up {
          animation: slide-up 0.8s ease-out forwards;
        }

        .animate-fade-in {
          animation: fade-in 1s ease-out forwards;
        }
      `}</style>

      {/* Elegant Hero Banner */}
      <div className="relative h-[450px] md:h-[550px] overflow-hidden bg-white">
        {bannerSlides.map((slide, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-all duration-1000 ${index === currentSlide ? "opacity-100 z-10" : "opacity-0 z-0"
              }`}
          >
            {/* Background Image with Overlay */}
            <img
              src={slide.image}
              alt={slide.title}
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div
              className={`absolute inset-0 bg-gradient-to-r ${slide.gradient}`}
            ></div>

            {/* Subtle particles */}
            <div className="absolute inset-0">
              {[...Array(8)].map((_, i) => (
                <div
                  key={i}
                  className="absolute w-2 h-2 bg-yellow-400/25 rounded-full"
                  style={{
                    left: `${20 + i * 12}%`,
                    top: `${30 + (i % 3) * 20}%`,
                    animation: `float ${4 + i}s ease-in-out infinite`,
                    animationDelay: `${i * 0.5}s`,
                  }}
                />
              ))}
            </div>

            <div className="container mx-auto px-6 md:px-12 h-full flex items-center relative z-10">
              <div className="flex items-center justify-between w-full gap-8">
                {/* Left Content */}
                <div className="max-w-2xl flex-1">
                  {/* Elegant Badge */}
                  <div className="inline-flex items-center gap-2 bg-white/15 backdrop-blur-md px-5 py-2 rounded-full border border-[#FFD700]/40 mb-6 animate-fade-in">
                    <Sparkles className="w-4 h-4 text-[#FFD700]" />
                    <span className="text-white text-sm font-medium tracking-wider">
                      EXCLUSIVE OFFER
                    </span>
                  </div>

                  {/* Title - Refined Size */}
                  <h2 className=" text-3xl md:text-5xl font-bold text-white mb-3 leading-tight animate-slide-up">
                    {slide.title}
                  </h2>

                  {/* Subtitle - Elegant Typography */}
                  <p
                    className="font-elegant text-xl md:text-2xl text-blue-100/90 mb-4 animate-slide-up"
                    style={{ animationDelay: "0.1s" }}
                  >
                    {slide.subtitle}
                  </p>

                  {/* Description */}
                  <p
                    className="text-white/80 text-base md:text-lg mb-6 max-w-lg animate-slide-up"
                    style={{ animationDelay: "0.2s" }}
                  >
                    {slide.description}
                  </p>

                  {/* Discount Badge - Refined */}
                  <div
                    className="inline-block mb-8 animate-slide-up"
                    style={{ animationDelay: "0.3s" }}
                  >
                    <div className="bg-[#FFD700]/15 backdrop-blur-sm px-6 py-3 rounded-xl border border-[#FFD700]/40">
                      <p className="text-xl md:text-2xl font-bold text-yellow-200">
                        {slide.discount}
                      </p>
                    </div>
                  </div>

                  {/* CTA Button - Elegant */}
                  <div
                    className="animate-slide-up"
                    style={{ animationDelay: "0.4s" }}
                  >
                    <Link
                      to="/products"
                      className="inline-flex items-center gap-3 bg-white text-[#0f62fe] px-8 py-4 rounded-xl font-semibold text-lg
                               border-2 border-[#FFD700]
                               hover:bg-[#FFD700] hover:text-[#0f62fe]
                               hover:shadow-[0_10px_40px_rgba(255,215,0,0.35)]
                               transition-all duration-300 hover:scale-105"
                    >
                      Shop Now
                      <ArrowRight className="w-5 h-5" />
                    </Link>
                  </div>
                </div>

                {/* Right Side - Creative Product Display */}
                <div className="hidden lg:flex flex-1 items-center justify-center">
                  <div className="relative">
                    {/* Decorative Glow */}
                    <div
                      className="absolute inset-0 blur-[100px] opacity-40"
                      style={{ background: slide.accent }}
                    ></div>

                    {/* Product Card with Shadow */}
                    <div
                      className="relative bg-white/95 backdrop-blur-sm rounded-3xl p-8 shadow-2xl 
                                  transform hover:scale-105 transition-all duration-700 
                                  border-4 border-white/50"
                    >
                      {/* Product Image */}
                      <img
                        src={slide.image}
                        alt={slide.title}
                        className="w-full h-[380px] object-contain drop-shadow-2xl"
                      />

                      {/* Floating Badge - Top Right */}
                      <div
                        className="absolute -top-4 -right-4 bg-gradient-to-br from-[#0f62fe] to-[#FFD700] 
                                    px-6 py-3 rounded-2xl shadow-xl transform rotate-3 hover:rotate-0 transition
                                    border border-[#FFD700]/60"
                      >
                        <p className="text-white font-black text-sm">
                          BEST SELLER
                        </p>
                      </div>

                      {/* Rating Badge - Top Left */}
                      <div
                        className="absolute -top-4 -left-4 bg-white rounded-2xl px-4 py-2 shadow-xl 
                                    border-2 border-[#FFD700]"
                      >
                        <div className="flex items-center gap-1">
                          <span className="text-[#FFD700] text-lg">★</span>
                          <span className="font-bold text-[#0f62fe]">4.9</span>
                        </div>
                      </div>

                      {/* Price Tag - Bottom */}
                      <div
                        className="absolute -bottom-4 left-1/2 -translate-x-1/2 
                                    bg-[#FFD700] border border-[#0f62fe]/40
                                    px-8 py-3 rounded-2xl shadow-xl"
                      >
                        <p className="text-[#0f62fe] font-bold text-lg">
                          Limited Stock!
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}

        {/* Navigation Buttons */}
        <button
          onClick={prevSlide}
          className="absolute left-4 top-1/2 -translate-y-1/2 z-20
                   bg-white/10 hover:bg-[#FFD700]/20 backdrop-blur-md
                   rounded-full p-3 border border-[#FFD700]/30
                   transition-all duration-300 hover:scale-110"
        >
          <ChevronLeft className="w-5 h-5 text-white" />
        </button>
        <button
          onClick={nextSlide}
          className="absolute right-4 top-1/2 -translate-y-1/2 z-20
                   bg-white/10 hover:bg-[#FFD700]/20 backdrop-blur-md
                   rounded-full p-3 border border-[#FFD700]/30
                   transition-all duration-300 hover:scale-110"
        >
          <ChevronRight className="w-5 h-5 text-white" />
        </button>

        {/* Elegant Dots */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2 z-20">
          {bannerSlides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`transition-all ${index === currentSlide
                ? "bg-[#FFD700] w-8 h-2"
                : "bg-white/40 w-2 h-2"
                } rounded-full`}
            />
          ))}
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 md:px-6 py-12">


        {/* Weekly Bestsellers */}
        <ProductSection
          title="Weekly Bestsellers"
          products={MOCK_PRODUCTS.weeklyBestsellers}
        />

        {/* Rising Stars */}
        <ProductSection
          title="Rising Stars"
          products={MOCK_PRODUCTS.risingStars}
        />

        {/* New Bestsellers */}
        <ProductSection
          title="New Bestsellers"
          products={MOCK_PRODUCTS.newBestsellers}
        />

        {/* Featured Products */}
        <ProductSection
          title="Featured Products"
          products={MOCK_PRODUCTS.featuredProducts}
        />

      </div>
    </div>
  );
};

export default HomePage;

