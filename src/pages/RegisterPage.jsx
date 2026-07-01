import React, { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  Mail,
  Lock,
  User,
  Eye,
  EyeOff,
  Phone,
  Chrome,
  ShoppingBag,
  Sparkles,
} from "lucide-react";
import { userAPI } from "../services/api";
import toast from "react-hot-toast";

const RegisterPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({});

  console.log(location.pathname);
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.id]: e.target.value,
    });
  };

  console.log(formData);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);
      const res = await fetch("/api/users/register", {
        method: "POST",
        headers: {
          "content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });
      const data = await res.text();
      if (data.success == false) {
        console.log(data);
        setLoading(false);
        return;
      }
      navigate("/login");
    } catch (error) {
      console.error("Registration error:", error);
      toast.error("Registration failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSignup = () => {
    toast("Google signup coming soon!", { icon: "🚀" });
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] relative overflow-y-auto lg:overflow-hidden">
      {/* Custom Fonts */}
      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) translateX(0px); }
          50% { transform: translateY(-20px) translateX(10px); }
        }
        
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
      `}</style>

      {/* Background Effects */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-1/2 -left-1/2 w-full h-full bg-amber-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div
          className="absolute -bottom-1/2 -right-1/2 w-full h-full bg-yellow-500/10 rounded-full blur-3xl animate-pulse"
          style={{ animationDelay: "2s" }}
        ></div>
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-amber-600/5 rounded-full blur-2xl animate-float"></div>
      </div>

      <div className="relative z-10 min-h-screen flex items-center justify-center px-4 py-20 lg:py-12">
        <div className="max-w-5xl w-full">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            {/* Left Side - Branding */}
            <div className="hidden lg:block text-white">
              {/* Logo */}
              <div className="mb-12">
                <div className="flex items-center gap-4 mb-6">
                  <div
                    className="w-16 h-16 rounded-2xl bg-gradient-to-br from-amber-500 via-yellow-500 to-amber-600 
                               flex items-center justify-center shadow-2xl"
                  >
                    <ShoppingBag
                      className="w-8 h-8 text-white"
                      strokeWidth={2.5}
                    />
                  </div>
                  <div>
                    <h1 className=" text-5xl font-bold">
                      HOME<span className="text-amber-400">MART</span>
                    </h1>
                  </div>
                </div>
                <p className="text-xl text-gray-400 leading-relaxed">
                  Join thousands of happy customers shopping premium electronics
                </p>
              </div>

              {/* Features */}
              <div className="space-y-6">
                {[
                  {
                    icon: Sparkles,
                    title: "Exclusive Deals",
                    desc: "Get access to member-only discounts",
                  },
                  {
                    icon: ShoppingBag,
                    title: "Premium Selection",
                    desc: "Curated collection of top brands",
                  },
                  {
                    icon: User,
                    title: "Personalized Experience",
                    desc: "Recommendations just for you",
                  },
                ].map((feature, index) => (
                  <div
                    key={index}
                    className="flex items-start gap-4 p-4 rounded-2xl bg-white/5 backdrop-blur-sm 
                             border border-white/10 hover:bg-white/10 transition-all"
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    <div
                      className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-500 to-yellow-600 
                                 flex items-center justify-center flex-shrink-0 shadow-lg"
                    >
                      <feature.icon className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="font-bold text-lg mb-1">
                        {feature.title}
                      </h3>
                      <p className="text-gray-400 text-sm">{feature.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Side - Register Form */}
            <div className="bg-white rounded-3xl shadow-2xl p-6 sm:p-8 md:p-10">
              <div className="text-center mb-8">
                <h2 className=" text-4xl font-bold text-gray-900 mb-2">
                  Create <span className="text-amber-600">Account</span>
                </h2>
                <p className="text-gray-600">
                  Join us and start shopping today!
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5">
                {/* Full Name */}
                <div>
                  <label className="block text-sm font-bold text-gray-900 mb-2">
                    Full Name <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-amber-600" />
                    <input
                      type="text"
                      name="userName"
                      id="userName"
                      autoComplete="off"
                      //value={formData.userName}
                      onChange={handleChange}
                      placeholder="Enter your full name"
                      className="w-full pl-12 pr-4 py-4 bg-gray-50 border-2 border-gray-200 rounded-xl 
                               focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500
                               transition-all font-medium"
                    />
                  </div>
                </div>

                {/* Email */}
                <div>
                  <label className="block text-sm font-bold text-gray-900 mb-2">
                    Email Address <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-amber-600" />
                    <input
                      type="email"
                      name="email"
                      id="email"
                      autoComplete="off"
                      //value={formData.email}
                      onChange={handleChange}
                      placeholder="Enter your email"
                      className="w-full pl-12 pr-4 py-4 bg-gray-50 border-2 border-gray-200 rounded-xl 
                               focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500
                               transition-all font-medium"
                    />
                  </div>
                </div>

                {/* Phone */}
                <div>
                  <label className="block text-sm font-bold text-gray-900 mb-2">
                    Phone Number
                  </label>
                  <div className="relative">
                    <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-amber-600" />
                    <input
                      type="tel"
                      name="phoneNumber"
                      id="phoneNumber"
                      autoComplete="off"
                      // value={formData.phoneNumber}
                      onChange={handleChange}
                      placeholder="Enter your phone number"
                      className="w-full pl-12 pr-4 py-4 bg-gray-50 border-2 border-gray-200 rounded-xl 
                               focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500
                               transition-all font-medium"
                    />
                  </div>
                </div>

                {/* Password */}
                <div>
                  <label className="block text-sm font-bold text-gray-900 mb-2">
                    Password <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-amber-600" />
                    <input
                      type={showPassword ? "text" : "password"}
                      name="password"
                      autoComplete="off"
                      id="password"
                      //value={formData.password}
                      onChange={handleChange}
                      placeholder="Create a password"
                      className="w-full pl-12 pr-14 py-4 bg-gray-50 border-2 border-gray-200 rounded-xl 
                               focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500
                               transition-all font-medium"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-amber-600"
                    >
                      {showPassword ? (
                        <EyeOff className="w-5 h-5" />
                      ) : (
                        <Eye className="w-5 h-5" />
                      )}
                    </button>
                  </div>
                </div>

                {/* Confirm Password */}
                <div>
                  <label className="block text-sm font-bold text-gray-900 mb-2">
                    Confirm Password <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-amber-600" />
                    <input
                      type={showConfirmPassword ? "text" : "password"}
                      name="confirmPassword"
                      // value={formData.confirmPassword}
                      // id="confirmPassword"
                      autoComplete="off"
                      // onChange={handleChange}
                      placeholder="Confirm your password"
                      className="w-full pl-12 pr-14 py-4 bg-gray-50 border-2 border-gray-200 rounded-xl 
                               focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500
                               transition-all font-medium"
                    />
                    <button
                      type="button"
                      onClick={() =>
                        setShowConfirmPassword(!showConfirmPassword)
                      }
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-amber-600"
                    >
                      {showConfirmPassword ? (
                        <EyeOff className="w-5 h-5" />
                      ) : (
                        <Eye className="w-5 h-5" />
                      )}
                    </button>
                  </div>
                </div>

                {/* Terms */}
                <div className="flex items-start gap-3">
                  <input
                    type="checkbox"
                    required
                    className="mt-1 w-5 h-5 text-amber-600 border-gray-300 rounded focus:ring-amber-500"
                  />
                  <span className="text-sm text-gray-600">
                    I agree to the{" "}
                    <Link
                      to="/terms"
                      className="text-amber-600 hover:text-amber-700 font-semibold"
                    >
                      Terms & Conditions
                    </Link>{" "}
                    and{" "}
                    <Link
                      to="/privacy"
                      className="text-amber-600 hover:text-amber-700 font-semibold"
                    >
                      Privacy Policy
                    </Link>
                  </span>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-gradient-to-r from-amber-500 to-yellow-600 hover:from-amber-600 hover:to-yellow-700
                           text-white py-4 rounded-xl font-bold text-lg shadow-xl hover:shadow-2xl
                           transition-all disabled:opacity-50 transform hover:scale-105"
                >
                  {loading ? "Creating Account..." : "Sign Up"}
                </button>
              </form>

              {/* Divider */}
              <div className="flex items-center gap-4 my-6">
                <div className="flex-1 border-t-2 border-gray-200"></div>
                <span className="text-sm text-gray-500 font-semibold">OR</span>
                <div className="flex-1 border-t-2 border-gray-200"></div>
              </div>

              {/* Google Signup */}
              <button
                onClick={handleGoogleSignup}
                className="w-full flex items-center justify-center gap-3 py-4 border-2 border-gray-300 
                         rounded-xl hover:bg-gray-50 transition-all font-semibold"
              >
                <Chrome className="w-5 h-5 text-blue-600" />
                Continue with Google
              </button>

              {/* Login Link */}
              <p className="text-center text-sm text-gray-600 mt-6">
                Already have an account?{" "}
                <Link
                  to="/login"
                  className="text-amber-600 hover:text-amber-700 font-bold"
                >
                  Login
                </Link>
              </p>
            </div>
          </div>

          {/* Back to Home */}
          <div className="text-center mt-8">
            <Link
              to="/"
              className="text-white hover:text-amber-400 transition-colors font-semibold inline-flex items-center gap-2"
            >
              ← Back to Home
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;
