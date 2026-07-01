import React from "react";
import { useLocation } from "react-router-dom";
import { Search, Filter, Star, ShoppingCart, CheckCircle2 } from "lucide-react";

export default function ThreeDFilesLandingPage() {
  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);
  const type = searchParams.get("type") || "All Items";

  const dummyItems = [
    { id: 1, title: "3D Brain Model for Anatomy", author: "Edu3D", price: "$25", rating: 4.9, sales: "500+", category: "3D Models", img: "https://images.unsplash.com/photo-1559757175-5700dde675bc?auto=format&fit=crop&w=600&q=80" },
    { id: 2, title: "Low Poly Classroom Bundle", author: "PolyDesign", price: "$15", rating: 4.8, sales: "800+", category: "Base Meshes", img: "https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&w=600&q=80" },
    { id: 3, title: "3D Physics Lab Equipment", author: "Science3D", price: "$35", rating: 4.7, sales: "300+", category: "3D Models", img: "https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=600&q=80" },
    { id: 4, title: "Interactive 3D Globe Model", author: "GeoAssets", price: "$18", rating: 4.9, sales: "1.2K+", category: "3D Models", img: "https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&w=600&q=80" },
    { id: 5, title: "Microscope 3D Asset", author: "LabPro", price: "$22", rating: 4.8, sales: "400+", category: "3D Models", img: "https://images.unsplash.com/photo-1582719471324-c1044fd53f7c?auto=format&fit=crop&w=600&q=80" },
    { id: 6, title: "3D Graduation Cap & Diploma", author: "UniAssets", price: "$10", rating: 4.6, sales: "2K+", category: "3D Models", img: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=600&q=80" },
  ];
  
  const categories = ["3D Models", "Base Meshes", "Materials", "Animations"];

  return <GenericLandingPage title="3D Files for Education" description="High quality 3D models and assets for educational platforms." items={dummyItems} type={type} categories={categories} bgImage="https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&w=1500&q=80" />;
}

export function AIToolsLandingPage() {
  const dummyItems = [
    { id: 1, title: "AI Essay Grader API", author: "SmartEd", price: "$49", rating: 4.9, sales: "5K+", category: "AI Tools", img: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=600&q=80" },
    { id: 2, title: "AI Lesson Plan Generator", author: "TeachAI", price: "$29", rating: 4.8, sales: "8K+", category: "AI Tools", img: "https://images.unsplash.com/photo-1488190211105-8b0e65b80b4e?auto=format&fit=crop&w=600&q=80" },
    { id: 3, title: "Smart Tutor Chatbot Template", author: "BotBuilders", price: "$35", rating: 4.7, sales: "3K+", category: "AI Tools", img: "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=600&q=80" },
    { id: 4, title: "Unlimited Educational Stock Access", author: "EduStock", price: "$99", rating: 4.9, sales: "12K+", category: "Stock Assets", img: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=600&q=80" },
    { id: 5, title: "AI Voiceover for E-learning", author: "VoicePro", price: "$22", rating: 4.8, sales: "4K+", category: "AI Tools", img: "https://images.unsplash.com/photo-1589903308904-1010c2294adc?auto=format&fit=crop&w=600&q=80" },
    { id: 6, title: "AI Presentation Maker", author: "SlideAI", price: "$19", rating: 4.6, sales: "10K+", category: "AI Tools", img: "https://images.unsplash.com/photo-1542744094-3a31f272c490?auto=format&fit=crop&w=600&q=80" },
  ];
  
  const categories = ["AI Tools", "Stock Assets", "Prompt Templates", "Plugins"];
  return <GenericLandingPage title="AI Tools & Stock Assets" description="Power your educational apps with cutting edge AI tools." items={dummyItems} type="All Items" categories={categories} bgImage="https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1500&q=80" />;
}

export function AppStudioLandingPage() {
  const dummyItems = [
    { id: 1, title: "Math Learning Game Template", author: "EduGames", price: "$49", rating: 4.9, sales: "5K+", category: "Games", img: "https://images.unsplash.com/photo-1596495578065-6e0763fa1178?auto=format&fit=crop&w=600&q=80" },
    { id: 2, title: "Exam Prep Quiz App", author: "QuizMaster", price: "$39", rating: 4.8, sales: "8K+", category: "Exam app", img: "https://images.unsplash.com/photo-1606326608606-aa0b62935f2b?auto=format&fit=crop&w=600&q=80" },
    { id: 3, title: "Tuition Management System UI", author: "AppDesign", price: "$55", rating: 4.7, sales: "3K+", category: "Tution app", img: "https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=600&q=80" },
    { id: 4, title: "Language Learning App Clone", author: "LingoTech", price: "$69", rating: 4.9, sales: "1.2K+", category: "Educational app", img: "https://images.unsplash.com/photo-1546410531-bea4edad646a?auto=format&fit=crop&w=600&q=80" },
    { id: 5, title: "Student Progress Tracker", author: "TrackPro", price: "$29", rating: 4.8, sales: "4K+", category: "Utilities", img: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=600&q=80" },
    { id: 6, title: "Kids Alphabet & Phonics App", author: "KidLearn", price: "$19", rating: 4.6, sales: "10K+", category: "Babies section", img: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=600&q=80" },
  ];
  
  const categories = ["Games", "Exam app", "Tution app", "Educational app", "Utilities", "Babies section"];
  return <GenericLandingPage title="Educational App Studio" description="Ready-to-use app templates for tuition and e-learning." items={dummyItems} type="All Items" categories={categories} bgImage="https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=1500&q=80" />;
}

export function HotSalesLandingPage() {
  const dummyItems = [
    { id: 1, title: "Complete E-learning WordPress Theme", author: "WP-Master", price: "$69", rating: 4.9, sales: "25K+", category: "WordPress Themes", img: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=600&q=80" },
    { id: 2, title: "Ultimate School Management Script", author: "CodeNinja", price: "$89", rating: 4.8, sales: "18K+", category: "Scripts", img: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=600&q=80" },
    { id: 3, title: "Educational Video Template Pack", author: "VideoPro", price: "$45", rating: 4.7, sales: "13K+", category: "Video Templates", img: "https://images.unsplash.com/photo-1536240478700-b869070f9279?auto=format&fit=crop&w=600&q=80" },
    { id: 4, title: "Best-selling Online Course UI Kit", author: "DesignHub", price: "$29", rating: 4.9, sales: "11K+", category: "Top Deals", img: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=600&q=80" },
    { id: 5, title: "50% Off Educational Graphics Bundle", author: "BundleKing", price: "$15", rating: 4.8, sales: "24K+", category: "Limited Time Offers", img: "https://images.unsplash.com/photo-1606326608606-aa0b62935f2b?auto=format&fit=crop&w=600&q=80" },
    { id: 6, title: "Bestselling Tutor Directory Script", author: "DevPro", price: "$59", rating: 4.6, sales: "9K+", category: "Bestsellers", img: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=600&q=80" },
  ];
  const categories = ["WordPress Themes", "Scripts", "Video Templates", "Top Deals", "Limited Time Offers", "Bestsellers"];
  return <GenericLandingPage title="Hot Sales & Top Educational Deals" description="Grab the best-selling tuition and learning assets at a discount." items={dummyItems} type="All Items" categories={categories} bgImage="https://images.unsplash.com/photo-1558223173-5062a29330bfc?auto=format&fit=crop&w=1500&q=80" />;
}

function GenericLandingPage({ title, description, items, type, categories, bgImage }) {
  const [currentPage, setCurrentPage] = React.useState(1);

  return (
    <div className="bg-[#f8f9fa] min-h-screen pb-16 font-[Poppins]">
      {/* Banner Section */}
      <div className="bg-[#1a1a1a] text-white py-16 px-4 relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img src={bgImage || "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=1500&q=80"} alt="background" className="w-full h-full object-cover" />
        </div>
        <div className="container mx-auto relative z-10 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">{title}</h1>
          <p className="text-lg text-gray-300 mb-8 max-w-2xl mx-auto">{description}</p>
          <div className="max-w-3xl mx-auto flex flex-col sm:flex-row gap-3 sm:gap-0 px-4 sm:px-0">
            <input 
              type="text" 
              placeholder={`Search in ${type}...`} 
              className="w-full px-6 py-4 rounded-lg sm:rounded-none sm:rounded-l-lg text-gray-800 focus:outline-none text-lg border border-transparent focus:border-[#0f62fe]" 
            />
            <button className="bg-[#0f62fe] hover:bg-blue-700 text-white px-8 py-4 rounded-lg sm:rounded-none sm:rounded-r-lg font-semibold transition-colors flex justify-center items-center gap-2">
              <Search size={20} /> Search
            </button>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 mt-8 flex flex-col md:flex-row gap-8">
        {/* Sidebar */}
        <div className="w-full md:w-1/4">
          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100 mb-6">
            <h3 className="font-semibold text-lg mb-4 flex items-center gap-2">
              <Filter size={18} className="text-[#0f62fe]" /> Filters
            </h3>
            
            <div className="mb-6">
              <h4 className="font-medium mb-3 text-gray-700">Categories</h4>
              <ul className="space-y-2 text-sm text-gray-600">
                {categories.map((cat, idx) => (
                   <li key={idx} className={`flex items-center justify-between cursor-pointer ${type === cat ? 'text-[#0f62fe] font-medium' : 'hover:text-[#0f62fe]'}`}>
                     <span>{cat}</span>
                     <span className={type === cat ? "bg-blue-50 px-2 py-0.5 rounded text-xs" : "bg-gray-100 px-2 py-0.5 rounded text-xs"}>
                        {Math.floor(Math.random() * 5000) + 100}
                     </span>
                   </li>
                ))}
              </ul>
            </div>

            <div className="mb-6">
              <h4 className="font-medium mb-3 text-gray-700">Price</h4>
              <div className="flex items-center gap-2">
                <input type="number" placeholder="Min" className="w-full border rounded px-2 py-1.5 text-sm" />
                <span>-</span>
                <input type="number" placeholder="Max" className="w-full border rounded px-2 py-1.5 text-sm" />
                <button className="bg-gray-200 hover:bg-gray-300 px-3 py-1.5 rounded text-sm transition-colors">Go</button>
              </div>
            </div>

            <div>
              <h4 className="font-medium mb-3 text-gray-700">Rating</h4>
              <div className="space-y-2">
                {[4, 3, 2, 1].map((stars) => (
                  <label key={stars} className="flex items-center gap-2 cursor-pointer">
                    <input type="radio" name="rating" className="text-[#0f62fe]" />
                    <div className="flex text-yellow-400">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} size={14} fill={i < stars ? "currentColor" : "none"} />
                      ))}
                    </div>
                    <span className="text-sm text-gray-500">& Up</span>
                  </label>
                ))}
              </div>
            </div>
          </div>
          
          <div className="bg-[#FFF4BF] p-6 rounded-lg border border-[#FFD700]/50 text-center">
            <h4 className="font-bold text-gray-800 mb-2">MangoBite Platform</h4>
            <p className="text-sm text-gray-600 mb-4">Get unlimited downloads of 10+ million design assets, themes & more.</p>
            <button className="bg-[#000000] text-white w-full py-2 rounded font-medium hover:bg-gray-800 transition-colors">
              Subscribe Now
            </button>
          </div>
        </div>
        
        {/* Product Grid */}
        <div className="w-full md:w-3/4">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 sm:gap-0 mb-6 bg-white p-4 rounded-lg shadow-sm border border-gray-100">
            <div>
              <span className="text-gray-500 mr-2">Showing results for:</span>
              <span className="font-semibold text-gray-800">{type}</span>
            </div>
            <div className="flex items-center gap-3 w-full sm:w-auto">
              <span className="text-sm text-gray-500 shrink-0">Sort by:</span>
              <select className="border rounded px-3 py-1.5 text-sm focus:outline-none focus:border-[#0f62fe] w-full sm:w-auto">
                <option>Best Sellers</option>
                <option>Newest</option>
                <option>Best Rated</option>
                <option>Price: Low to High</option>
              </select>
            </div>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
            {(() => {
              let filtered = items.filter(item => 
                type === "All Items" || 
                item.category === type || 
                item.title.toLowerCase().includes(type.toLowerCase())
              );
              if (filtered.length < 6) {
                const otherItems = items.filter(i => !filtered.includes(i));
                filtered = [...filtered, ...otherItems].slice(0, 6);
              }
              return filtered.slice(0, 6);
            })().map((item) => (
              <div key={item.id} className="bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow border border-gray-100 flex flex-col">
                <div className="relative h-48 overflow-hidden group">
                  <img src={item.img} alt={item.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3">
                    <button className="bg-white text-gray-800 px-4 py-2 rounded font-medium text-sm hover:bg-gray-100">Live Preview</button>
                    <button className="bg-white text-gray-800 p-2 rounded hover:bg-gray-100">
                      <Star size={18} />
                    </button>
                  </div>
                </div>
                <div className="p-5 flex-1 flex flex-col">
                  <span className="text-xs font-semibold text-[#0f62fe] mb-1 uppercase tracking-wider">{item.category}</span>
                  <h3 className="font-semibold text-gray-800 text-sm mb-2 line-clamp-2 hover:text-[#0f62fe] cursor-pointer">
                    {item.title}
                  </h3>
                  <p className="text-xs text-gray-500 mb-4">by <span className="text-gray-700 font-medium hover:underline cursor-pointer">{item.author}</span></p>
                  
                  <div className="mt-auto">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-1">
                        <Star size={14} className="text-yellow-400" fill="currentColor" />
                        <span className="text-sm font-medium text-gray-700">{item.rating}</span>
                        <span className="text-xs text-gray-400">({item.sales} sales)</span>
                      </div>
                      <div className="flex items-center gap-1 text-green-600 text-xs font-medium">
                        <CheckCircle2 size={12} />
                        Quality checked
                      </div>
                    </div>
                    <div className="flex items-center justify-between border-t pt-3">
                      <span className="text-xl font-bold text-gray-900">{item.price}</span>
                      <button className="flex items-center gap-1.5 bg-[#f8f9fa] hover:bg-[#e9ecef] border px-3 py-1.5 rounded text-sm font-medium text-gray-700 transition-colors">
                        <ShoppingCart size={16} /> Add to Cart
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Pagination */}
          <div className="mt-10 flex justify-center">
            <div className="flex gap-1">
              <button 
                onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                className="w-10 h-10 flex items-center justify-center rounded border bg-white text-gray-500 hover:bg-gray-50 disabled:opacity-50" 
                disabled={currentPage === 1}
              >
                &laquo;
              </button>
              {[1, 2, 3].map((page) => (
                <button 
                  key={page}
                  onClick={() => setCurrentPage(page)}
                  className={`w-10 h-10 flex items-center justify-center rounded border font-medium transition-colors ${
                    currentPage === page 
                      ? "bg-[#0f62fe] text-white border-[#0f62fe]" 
                      : "bg-white text-gray-700 border-gray-200 hover:bg-gray-50"
                  }`}
                >
                  {page}
                </button>
              ))}
              <button 
                onClick={() => setCurrentPage(prev => Math.min(3, prev + 1))}
                className="w-10 h-10 flex items-center justify-center rounded border bg-white text-gray-700 hover:bg-gray-50 disabled:opacity-50"
                disabled={currentPage === 3}
              >
                &raquo;
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
