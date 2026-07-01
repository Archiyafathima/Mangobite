import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Mail,
  Lock,
  Eye,
  EyeOff,
  ShoppingBag,
  Sparkles,
  ArrowRight,
  User,
  Store,
} from "lucide-react";
import toast from "react-hot-toast";
import { useDispatch, useSelector } from "react-redux";
import {
  signinFailure,
  signinStart,
  signinSuccess,
} from "../Redux/user/userSlice";

const LoginPage = () => {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const { Error, Loading } = useSelector((state) => state.user);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [userType, setUserType] = useState("customer");
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const dispatch = useDispatch();

  // Mouse tracking for parallax effect
  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth - 0.5) * 20,
        y: (e.clientY / window.innerHeight - 0.5) * 20,
      });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    dispatch(signinStart());

    // Switch endpoint based on selected user type
    const loginEndpoint = userType === "customer" 
      ? "/api/users/login" 
      : "/api/seller/login";

    try {
      console.log(" loginEndpoint: ", loginEndpoint);
      const res = await fetch(loginEndpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });
      const data = await res.json();
      console.log(" data: ", data);
      if (data.success === false) {
        setLoading(false);
        dispatch(signinFailure(data.errMessage));
        return;
      }
      console.log(" data: ", data);
      setLoading(false);
      setFormData({
        email: "",
        password: "",
      });
      dispatch(signinSuccess(data));
      
      const welcomeToast = userType === "customer" 
        ? `Welcome back, ${data.username}!` 
        : `Merchant Portal: Welcome back, ${data.username}!`;
      toast.success(welcomeToast);

      if (data.userRole === "Admin") {
        navigate("/admin", { replace: true });
      } else if (data.userRole === "Seller") {
        // Redirection for Seller - typical to go to admin/dashboard area for management
        navigate("/seller", { replace: true });
      } else {
        navigate("/", { replace: true });
      }
    } catch (err) {
      console.log(err.message);
      setLoading(false);
      dispatch(signinFailure(err.message));
    }

  };

  return (
    <div className="min-h-screen flex flex-col lg:flex-row relative bg-[#0a0a0a] overflow-y-auto lg:overflow-hidden">
      <style>{`
        @keyframes float-diagonal {
          0%, 100% { transform: translate(0, 0) rotate(0deg); }
          33% { transform: translate(30px, -30px) rotate(5deg); }
          66% { transform: translate(-20px, 20px) rotate(-5deg); }
        }

        @keyframes shimmer {
          0% { background-position: -1000px 0; }
          100% { background-position: 1000px 0; }
        }

        @keyframes glow-pulse {
          0%, 100% { opacity: 0.3; filter: blur(40px); }
          50% { opacity: 0.6; filter: blur(60px); }
        }

        @keyframes slide-in-left {
          from { 
            opacity: 0; 
            transform: translateX(-50px);
          }
          to { 
            opacity: 1; 
            transform: translateX(0);
          }
        }

        @keyframes slide-in-right {
          from { 
            opacity: 0; 
            transform: translateX(50px);
          }
          to { 
            opacity: 1; 
            transform: translateX(0);
          }
        }

        @keyframes fade-in-up {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-float-diagonal {
          animation: float-diagonal 20s ease-in-out infinite;
        }

        .animate-shimmer {
          background: linear-gradient(90deg, transparent, rgba(255,255,255,0.1), transparent);
          background-size: 200% 100%;
          animation: shimmer 3s infinite;
        }

        .animate-glow {
          animation: glow-pulse 4s ease-in-out infinite;
        }

        .animate-slide-in-left {
          animation: slide-in-left 0.8s ease-out forwards;
        }

        .animate-slide-in-right {
          animation: slide-in-right 0.8s ease-out forwards;
        }

        .animate-fade-in-up {
          animation: fade-in-up 0.6s ease-out forwards;
        }

        .glass-morphism {
          background: rgba(255, 255, 255, 0.03);
          backdrop-filter: blur(20px);
          border: 1px solid rgba(255, 255, 255, 0.1);
        }

        .golden-shimmer {
          background: linear-gradient(
            135deg,
            rgba(212, 175, 55, 0.1) 0%,
            rgba(255, 215, 0, 0.2) 50%,
            rgba(212, 175, 55, 0.1) 100%
          );
        }

        input:-webkit-autofill,
        input:-webkit-autofill:hover,
        input:-webkit-autofill:focus {
          -webkit-box-shadow: 0 0 0px 1000px #1a1a1a inset;
          -webkit-text-fill-color: #ffffff;
          transition: background-color 5000s ease-in-out 0s;
        }
      `}</style>

      {/* Left Side - Luxurious Brand Experience */}
      <div className="hidden lg:flex lg:w-[55%] relative items-center justify-center p-16 overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#1a1a1a] via-[#0a0a0a] to-[#000000]"></div>

        {/* Glowing Orbs with Parallax */}
        <div
          className="absolute top-20 left-20 w-[600px] h-[600px] rounded-full animate-glow"
          style={{
            background:
              "radial-gradient(circle, rgba(212,175,55,0.15) 0%, transparent 70%)",
            transform: `translate(${mousePosition.x * 0.5}px, ${
              mousePosition.y * 0.5
            }px)`,
          }}
        ></div>
        <div
          className="absolute bottom-10 right-20 w-[500px] h-[500px] rounded-full animate-glow"
          style={{
            background:
              "radial-gradient(circle, rgba(255,215,0,0.1) 0%, transparent 70%)",
            animationDelay: "2s",
            transform: `translate(${mousePosition.x * -0.3}px, ${
              mousePosition.y * -0.3
            }px)`,
          }}
        ></div>

        {/* Floating Particles */}
        {[...Array(30)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-gradient-to-r from-amber-400/30 to-yellow-500/30 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animation: `float-diagonal ${
                15 + Math.random() * 20
              }s ease-in-out infinite`,
              animationDelay: `${Math.random() * 5}s`,
              opacity: Math.random() * 0.5 + 0.2,
            }}
          />
        ))}

        {/* Elegant Grid Pattern */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `
              linear-gradient(rgba(212,175,55,0.3) 1px, transparent 1px),
              linear-gradient(90deg, rgba(212,175,55,0.3) 1px, transparent 1px)
            `,
            backgroundSize: "80px 80px",
          }}
        ></div>

        {/* Content Container */}
        <div className="relative z-10 max-w-2xl w-full">
          {/* Main Brand Card */}
          <div className="glass-morphism rounded-3xl p-12 shadow-[0_20px_80px_rgba(0,0,0,0.5)] mb-8 animate-slide-in-left">
            {/* Logo Section */}
            <div className="flex items-center gap-4 mb-12">
              <div
                className="w-16 h-16 rounded-2xl bg-gradient-to-br from-amber-500 via-yellow-500 to-amber-600 
                            flex items-center justify-center shadow-[0_10px_40px_rgba(212,175,55,0.3)]"
              >
                {userType === "customer" ? (
                  <ShoppingBag className="w-8 h-8 text-white" strokeWidth={2.5} />
                ) : (
                  <Store className="w-8 h-8 text-white" strokeWidth={2.5} />
                )}
              </div>
              <div>
                <h1 className=" text-3xl font-bold tracking-tight">
                  <span className="bg-gradient-to-r from-amber-400 via-yellow-500 to-amber-400 bg-clip-text text-transparent uppercase">
                    {userType === "customer" ? "HOME" : "SELLER"}
                  </span>
                  <span className="text-amber-100 uppercase">{userType === "customer" ? "MART" : "HUB"}</span>
                </h1>
                <p className="text-amber-200/60 text-sm font-elegant tracking-wide">
                  {userType === "customer" ? "Luxury Shopping Experience" : "Premium Merchant Platform"}
                </p>
              </div>
            </div>

            {/* Hero Image with Sophisticated Frame */}
            <div className="relative mb-10 group">
              <div
                className="absolute inset-0 bg-gradient-to-br from-amber-500/20 to-yellow-500/20 rounded-2xl blur-2xl 
                            group-hover:blur-3xl transition-all duration-700"
              ></div>
              <div className="relative overflow-hidden rounded-2xl border-2 border-amber-500/20">
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent z-10"></div>
                <img
                  src={userType === "customer" 
                    ? "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&q=80" 
                    : "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&q=80"}
                  alt={userType === "customer" ? "Luxury Shopping" : "Business Growth"}
                  className="w-full h-80 object-cover transform group-hover:scale-105 transition-transform duration-700"
                />
                {/* Floating Badge */}
                <div className="absolute top-6 right-6 z-20 glass-morphism px-4 py-2 rounded-full border border-amber-400/30">
                  <div className="flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-amber-400" />
                    <span className="text-amber-100 text-sm font-semibold">
                      Premium Access
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Elegant Divider */}
            <div className="flex items-center gap-4 mb-10">
              <div className="h-px flex-1 bg-gradient-to-r from-transparent via-amber-500/30 to-transparent"></div>
              <div className="w-2 h-2 rounded-full bg-amber-500/40"></div>
              <div className="h-px flex-1 bg-gradient-to-r from-transparent via-amber-500/30 to-transparent"></div>
            </div>

            {/* Headline */}
            <div className="space-y-4 text-center">
              <h2 className=" text-5xl font-bold leading-tight">
                <span className="block text-white mb-2">
                  {userType === "customer" ? "Elevate Your" : "Empower Your"}
                </span>
                <span className="block bg-gradient-to-r from-amber-300 via-yellow-400 to-amber-300 bg-clip-text text-transparent">
                  {userType === "customer" ? "Shopping Journey" : "Business Growth"}
                </span>
              </h2>
              <p className="font-elegant text-xl text-amber-100/70 leading-relaxed max-w-lg mx-auto">
                {userType === "customer" 
                  ? "Experience curated excellence with our sophisticated e-commerce platform designed for the discerning shopper"
                  : "Reach millions of customers and scale your business with our world-class seller ecosystem"}
              </p>
            </div>

            {/* Feature Pills */}
            <div className="flex flex-wrap justify-center gap-3 mt-10">
              {(userType === "customer" 
                ? ["Curated Selection", "Swift Delivery", "Premium Service"]
                : ["Global Reach", "Instant Payouts", "Seller Support"]
              ).map(
                (feature, i) => (
                  <div
                    key={feature}
                    className="glass-morphism px-6 py-3 rounded-full border border-amber-400/20
                           hover:border-amber-400/40 hover:bg-amber-500/5 transition-all duration-300
                           transform hover:-translate-y-1"
                    style={{
                      animationDelay: `${i * 0.15}s`,
                      animation: "fade-in-up 0.6s ease-out forwards",
                      opacity: 0,
                    }}
                  >
                    <span className="text-sm font-medium text-amber-100/80">
                      {feature}
                    </span>
                  </div>
                ),
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Right Side - Modern Login Form */}
      <div className="w-full lg:w-[45%] flex flex-col items-center justify-center p-4 sm:p-8 bg-gradient-to-br from-[#1a1a1a] to-[#0f0f0f] relative min-h-screen py-24 lg:py-0">
        {/* Subtle Background Pattern */}
        <div
          className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage: `radial-gradient(circle at 2px 2px, rgba(255,255,255,0.15) 1px, transparent 0)`,
            backgroundSize: "40px 40px",
          }}
        ></div>

        {/* User Type Toggle */}
        <div className="relative lg:absolute mb-10 lg:mb-0 lg:top-8 lg:right-8 z-20 animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
          <div className="glass-morphism p-1 rounded-2xl flex items-center gap-1 border border-amber-500/20 shadow-[0_8px_32px_rgba(0,0,0,0.3)] whitespace-nowrap">
            <button
              onClick={() => setUserType("customer")}
              className={`flex items-center gap-2 px-3 sm:px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-300 ${
                userType === "customer"
                  ? "bg-gradient-to-r from-amber-500 to-yellow-600 text-black shadow-lg"
                  : "text-amber-100/60 hover:text-amber-100 hover:bg-white/5"
              }`}
            >
              <User className={`w-4 h-4 ${userType === "customer" ? "text-black" : "text-amber-400"}`} />
              Customer
            </button>
            <button
              onClick={() => setUserType("seller")}
              className={`flex items-center gap-2 px-3 sm:px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-300 ${
                userType === "seller"
                  ? "bg-gradient-to-r from-amber-500 to-yellow-600 text-black shadow-lg"
                  : "text-amber-100/60 hover:text-amber-100 hover:bg-white/5"
              }`}
            >
              <Store className={`w-4 h-4 ${userType === "seller" ? "text-black" : "text-amber-400"}`} />
              Seller
            </button>
          </div>
        </div>

        <div className="w-full max-w-md relative z-10 animate-slide-in-right">
          {/* Mobile Logo (visible on small screens) */}
          <div className="lg:hidden text-center mb-10">
            <div className="inline-flex items-center justify-center w-14 h-14 rounded-xl bg-gradient-to-br from-amber-500 to-yellow-600 mb-4 shadow-lg">
              <ShoppingBag className="w-7 h-7 text-white" strokeWidth={2.5} />
            </div>
            <h1 className=" text-2xl font-bold">
              <span className="bg-gradient-to-r from-amber-400 to-yellow-500 bg-clip-text text-transparent">
                HOME
              </span>
              <span className="text-amber-100">MART</span>
            </h1>
          </div>

          {/* Login Form Card */}
          <div className="glass-morphism rounded-3xl p-6 sm:p-10 shadow-[0_20px_60px_rgba(0,0,0,0.4)]">
            {/* Header */}
            <div className="text-center mb-8">
              <h2 className=" text-4xl font-bold text-white mb-2">
                {userType === "customer" ? "Welcome Back" : "Seller Portal"}
              </h2>
              <p className="font-elegant text-lg text-gray-400">
                {userType === "customer" 
                  ? "Enter your credentials to continue" 
                  : "Login to manage your store"}
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Email */}
              <div
                className="animate-fade-in-up"
                style={{ animationDelay: "0.1s", opacity: 0 }}
              >
                <label className="block text-sm font-semibold text-amber-100/80 mb-3 tracking-wide">
                  {userType === "customer" ? "Email Address" : "Business Email"}
                </label>
                <div className="relative group">
                  <Mail
                    className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500 
                                 group-focus-within:text-amber-400 transition-colors duration-300"
                  />
                  <input
                    type="email"
                    name="email"
                    id="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder={userType === "customer" ? "your@email.com" : "merchant@store.com"}
                    className="w-full pl-12 pr-4 py-4 bg-[#1a1a1a] border-2 border-gray-800 rounded-xl
                             text-white placeholder-gray-600
                             focus:outline-none focus:border-amber-500/50 focus:bg-[#0f0f0f]
                             transition-all duration-300"
                  />
                </div>
              </div>

              {/* Password */}
              <div
                className="animate-fade-in-up"
                style={{ animationDelay: "0.2s", opacity: 0 }}
              >
                <label className="block text-sm font-semibold text-amber-100/80 mb-3 tracking-wide">
                  Password
                </label>
                <div className="relative group">
                  <Lock
                    className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500
                                 group-focus-within:text-amber-400 transition-colors duration-300"
                  />
                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    id="password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="Enter your password"
                    className="w-full pl-12 pr-14 py-4 bg-[#1a1a1a] border-2 border-gray-800 rounded-xl
                             text-white placeholder-gray-600
                             focus:outline-none focus:border-amber-500/50 focus:bg-[#0f0f0f]
                             transition-all duration-300"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 
                             hover:text-amber-400 transition-colors duration-300"
                  >
                    {showPassword ? (
                      <EyeOff className="w-5 h-5" />
                    ) : (
                      <Eye className="w-5 h-5" />
                    )}
                  </button>
                </div>
              </div>

              {/* Remember & Forgot */}
              <div
                className="flex items-center justify-between text-sm animate-fade-in-up"
                style={{ animationDelay: "0.3s", opacity: 0 }}
              >
                <label className="flex items-center gap-2 cursor-pointer group">
                  <input
                    type="checkbox"
                    className="w-4 h-4 rounded border-2 border-gray-700 bg-[#1a1a1a] 
                             checked:bg-amber-500 checked:border-amber-500
                             focus:ring-2 focus:ring-amber-500/30 focus:ring-offset-0
                             transition-all duration-300 cursor-pointer"
                  />
                  <span className="text-gray-400 group-hover:text-amber-400 transition-colors duration-300">
                    Remember me
                  </span>
                </label>
                <Link
                  to="/forgot-password"
                  className="text-amber-400 hover:text-amber-300 transition-colors duration-300 font-medium"
                >
                  Forgot Password?
                </Link>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-gradient-to-r from-amber-500 via-yellow-500 to-amber-500 
                         text-black font-bold py-4 rounded-xl
                         hover:shadow-[0_10px_40px_rgba(212,175,55,0.4)]
                         hover:scale-[1.02] active:scale-[0.98]
                         transition-all duration-300
                         disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100
                         flex items-center justify-center gap-2
                         animate-fade-in-up"
                style={{ animationDelay: "0.4s", opacity: 0 }}
              >
                {loading ? (
                  <>
                    <div className="w-5 h-5 border-2 border-black/20 border-t-black rounded-full animate-spin"></div>
                    <span>Logging in...</span>
                  </>
                ) : (
                  <>
                    <span>Login</span>
                    <ArrowRight className="w-5 h-5" />
                  </>
                )}
              </button>
            </form>

            {/* Divider */}
            <div
              className="flex items-center gap-4 my-8 animate-fade-in-up"
              style={{ animationDelay: "0.5s", opacity: 0 }}
            >
              <div className="flex-1 h-px bg-gradient-to-r from-transparent via-gray-800 to-transparent"></div>
              <span className="text-sm text-gray-600 font-medium">OR</span>
              <div className="flex-1 h-px bg-gradient-to-r from-transparent via-gray-800 to-transparent"></div>
            </div>

            {/* Sign Up Link */}
            <p
              className="text-center text-sm text-gray-400 animate-fade-in-up"
              style={{ animationDelay: "0.6s", opacity: 0 }}
            >
              Don't have an account?{" "}
              <Link
                to={userType === "customer" ? "/register" : "/seller-onboarding"}
                className="text-amber-400 hover:text-amber-300 font-bold transition-colors duration-300"
              >
                Create Account
              </Link>
            </p>
          </div>

          {/* Back to Home */}
          <div
            className="text-center mt-8 animate-fade-in-up"
            style={{ animationDelay: "0.7s", opacity: 0 }}
          >
            <Link
              to="/"
              className="text-gray-500 hover:text-amber-400 transition-colors duration-300 font-medium inline-flex items-center gap-2"
            >
              <span>←</span> Back to Home
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
