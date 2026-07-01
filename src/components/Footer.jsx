import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import {
  Phone,
  Mail,
  MapPin,
  ShoppingBag,
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
  Youtube,
  Zap,
} from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-white text-[#111111] relative overflow-hidden border-t border-[#FFD700]/40">
      {/* Decorative Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-1/2 -right-1/4 w-96 h-96 bg-[#FFD700]/12 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-1/2 -left-1/4 w-96 h-96 bg-[#FFD700]/10 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 py-10 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4">
          {/* Company Info */}
          <div>
            {/* Logo */}
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-xl bg-[#FFD700] flex items-center justify-center shadow-lg shadow-[#FFD700]/20">
                <Zap className="w-6 h-6 text-black fill-current" strokeWidth={2.5} />
              </div>
              <div className="flex flex-col">
                <h3 className="text-3xl font-bold leading-none">
                  <span className="text-[#111111]">TECH</span>
                  <span className="text-[#FFD700]"> MART</span>
                </h3>
                <span className="text-[10px] text-[#6b6b6b] font-medium tracking-wider uppercase mt-1">
                  Smart Technology. Real Solutions.
                </span>
              </div>
            </div>

            <p className="text-[#5f5f5f] mb-6 leading-relaxed font-medium text-sm">
              Your one-stop destination for premium digital assets, professional web themes, and creative resources.
            </p>

            {/* Contact Info */}
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-lg bg-[#FFD700]/10 flex items-center justify-center flex-shrink-0">
                  <Phone className="w-5 h-5 text-[#FFD700]" />
                </div>
                <div>
                  <p className="text-[#777777] font-medium text-sm">WhatsApp</p>
                  <a
                    href="tel:+12029182132"
                    className="text-[#333333] hover:text-[#FFD700] transition font-normal text-sm"
                  >
                    +91 98765 43210
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-lg bg-[#FFD700]/10 flex items-center justify-center flex-shrink-0">
                  <Mail className="w-5 h-5 text-[#FFD700]" />
                </div>
                <div>
                  <p className="text-[#777777] text-sm font-medium">Email Us</p>
                  <a
                    href="mailto:support@techmart.com"
                    className="text-[#333333] hover:text-[#FFD700] transition text-sm font-normal"
                  >
                    support@techmart.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-lg bg-[#FFD700]/10 flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-5 h-5 text-[#FFD700]" />
                </div>
                <div>
                  <p className="text-[#777777] text-sm font-medium">Address</p>
                  <p className="text-[#333333] font-normal text-sm">
                    Chennai , India
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Popular Categories */}
          <div>
            <h4 className="text-xl font-bold mb-6 text-[#111111]">
              Popular <span className="text-[#FFD700]">Categories</span>
            </h4>
            <ul className="space-y-3">
              {[
                { name: "Web Themes & Templates", path: "/products?category=Web Themes & Templates" },
                { name: "Code & Scripts", path: "/products?category=Code" },
                { name: "Graphics & Design", path: "/products?category=Graphics" },
                { name: "Video & Photos", path: "/products?category=Video" },
                { name: "3D Models", path: "/products?category=3D Files" },
                { name: "Audio", path: "/products?category=Audio" },
              ].map((item, index) => (
                <li key={index}>
                  <Link
                    to={item.path}
                    onClick={() => {
                      window.scrollTo({ top: 0, behavior: "smooth" });
                    }}
                    className="text-[#4b4b4b] hover:text-[#FFD700] transition-colors flex items-center gap-2 group text-sm"
                  >
                    <div className="w-1.5 h-1.5 rounded-full bg-[#FFD700] opacity-0 group-hover:opacity-100 transition"></div>
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Customer Services */}
          <div>
            <h4 className="text-xl font-bold mb-6 text-[#111111]">
              Customer <span className="text-[#FFD700]">Services</span>
            </h4>
            <ul className="space-y-3">
              {[
                { name: "About Us", path: "/about" },
                { name: "Licensing Terms", path: "/licensing" },
                { name: "Help Center", path: "/support" },
                { name: "Author Guidelines", path: "/authors" },
                { name: "Affiliate Program", path: "/affiliates" },
                { name: "Refund Policy", path: "/refunds" },
              ].map((item, index) => (
                <li key={index}>
                  <Link
                    to={item.path}
                    onClick={() => {
                      window.scrollTo({ top: 0, behavior: "smooth" });
                    }}
                    className="text-[#4b4b4b] hover:text-[#FFD700] transition-colors flex items-center gap-2 group text-sm"
                  >
                    <div className="w-1.5 h-1.5 rounded-full bg-[#FFD700] opacity-0 group-hover:opacity-100 transition"></div>
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-xl font-bold mb-6 text-[#111111]">
              Stay <span className="text-[#FFD700]">Connected</span>
            </h4>
            <p className="text-[#5f5f5f] mb-6 leading-relaxed font-medium text-sm">
              Subscribe to get weekly free assets, development tips, and exclusive discount deals!
            </p>

            {/* Newsletter Form */}
            <div className="mb-8">
              <div className="flex gap-2">
                <input
                  type="email"
                  placeholder="Your email"
                  className="px-3 py-3 bg-white border border-[#FFD700]/40 rounded-xl 
                           text-[#111111] placeholder-[#9a9a9a] focus:outline-none focus:border-[#FFD700]
                           focus:ring-2 focus:ring-[#FFD700]/30 transition-all text-base w-full md:w-1/2 lg:max-w-md"
                />
                <button
                  className="px-4 py-3 bg-[#FFD700] hover:bg-[#e6c200]
                                 rounded-xl font-medium text-black text-sm w-auto
                                 shadow-lg shadow-[#FFD700]/20 hover:shadow-xl transition-all transform hover:scale-105"
                >
                  Subscribe
                </button>
              </div>
            </div>

            {/* Social Media */}
            <div>
              <h5 className="text-[#111111] font-bold mb-4">Follow Us</h5>
              <div className="flex gap-3">
                {[
                  { icon: Facebook, link: "#", color: "hover:bg-blue-500" },
                  { icon: Twitter, link: "#", color: "hover:bg-sky-400" },
                  { icon: Instagram, link: "#", color: "hover:bg-pink-500" },
                  { icon: Linkedin, link: "#", color: "hover:bg-blue-600" },
                  { icon: Youtube, link: "#", color: "hover:bg-red-500" },
                ].map((social, index) => (
                  <a
                    key={index}
                    href={social.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`w-10 h-10 rounded-lg bg-white border border-[#FFD700]/40 
                             flex items-center justify-center text-[#5f5f5f] hover:text-black
                             ${social.color} hover:border-transparent transition-all transform hover:scale-110`}
                  >
                    <social.icon className="w-5 h-5" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* App Download Section */}
        <div className="mt-12 pt-10 border-t border-[#FFD700]/20">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h4 className="text-2xl font-bold text-[#111111] mb-2">
                Download Our <span className="text-[#FFD700]">Mobile App</span>
              </h4>
              <p className="text-[#6b6b6b] text-sm font-small">
                Shop on the go with our mobile application
              </p>
            </div>
            <div className="flex gap-4">
              <a
                href="#"
                className="px-6 py-3 bg-white border border-[#FFD700]/30 rounded-xl 
                         hover:bg-[#FFF4BF] hover:border-[#FFD700]/60 transition-all
                         flex items-center gap-3 group"
              >
                <div className="w-8 h-8 rounded-lg bg-[#FFD700]/10 flex items-center justify-center">
                  <svg
                    className="w-5 h-5 text-[#FFD700]"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                  >
                    <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
                  </svg>
                </div>
                <div className="text-left">
                  <p className="text-xs text-[#6b6b6b]">Download on the</p>
                  <p className="text-md font-bold text-[#111111]">App Store</p>
                </div>
              </a>
              <a
                href="#"
                className="px-6 py-3 bg-white border border-[#FFD700]/30 rounded-xl 
                         hover:bg-[#FFF4BF] hover:border-[#FFD700]/60 transition-all
                         flex items-center gap-3 group"
              >
                <div className="w-8 h-8 rounded-lg bg-[#FFD700]/10 flex items-center justify-center">
                  <svg
                    className="w-5 h-5 text-[#FFD700]"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                  >
                    <path d="M3,20.5V3.5C3,2.91 3.34,2.39 3.84,2.15L13.69,12L3.84,21.85C3.34,21.6 3,21.09 3,20.5M16.81,15.12L6.05,21.34L14.54,12.85L16.81,15.12M20.16,10.81C20.5,11.08 20.75,11.5 20.75,12C20.75,12.5 20.53,12.9 20.18,13.18L17.89,14.5L15.39,12L17.89,9.5L20.16,10.81M6.05,2.66L16.81,8.88L14.54,11.15L6.05,2.66Z" />
                  </svg>
                </div>
                <div className="text-left">
                  <p className="text-xs text-[#6b6b6b]">Get it on</p>
                  <p className="text-[#111111] font-bold">Google Play</p>
                </div>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-[#FFD700]/30 bg-[#FFF9D6]">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-[#5f5f5f] text-sm">
              © 2026 All rights reserved.{" "}
              <span className="text-[#B08900] font-bold">Tech Mart™</span>
            </p>
            <div className="flex items-center gap-6 text-sm">
              <Link to="/terms" className="text-[#333333] hover:text-[#FFD700] transition">Terms</Link>
              <Link to="/privacy" className="text-[#333333] hover:text-[#FFD700] transition">Privacy</Link>
              <Link to="/cookies" className="text-[#333333] hover:text-[#FFD700] transition">Cookies</Link>
              <Link to="/sitemap" className="text-[#333333] hover:text-[#FFD700] transition">Sitemap</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;


