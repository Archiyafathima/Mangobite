import React from "react";
import { useLocation } from "react-router-dom";
import { Search, Filter, Star, ShoppingCart, CheckCircle2 } from "lucide-react";

export default function AudioLandingPage() {
  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);
  const type = searchParams.get("type") || "All Items";

  const dummyAudio = [
    {
      id: 1,
      title: "Inspirational Educational Background Music",
      author: "AudioWave",
      price: "$19",
      rating: 4.9,
      sales: "12K+",
      category: "Music",
      img: "https://images.unsplash.com/photo-1511379938547-c1f69419868d?auto=format&fit=crop&w=600&q=80",
    },
    {
      id: 2,
      title: "E-learning UI Sound Kit",
      author: "SoundDesignPro",
      price: "$15",
      rating: 4.8,
      sales: "8K+",
      category: "Sound Effects",
      img: "https://images.unsplash.com/photo-1516280440502-861f6c449553?auto=format&fit=crop&w=600&q=80",
    },
    {
      id: 3,
      title: "Corporate Presentation Music Pack",
      author: "MelodyMakers",
      price: "$29",
      rating: 4.7,
      sales: "20K+",
      category: "Music Packs",
      img: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&w=600&q=80",
    },
    {
      id: 4,
      title: "Upbeat Study Lo-Fi Beats",
      author: "ChillVibes",
      price: "$22",
      rating: 4.9,
      sales: "35K+",
      category: "Music",
      img: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=600&q=80",
    },
    {
      id: 5,
      title: "School Bell & Kids Sound Effects",
      author: "SFXMaster",
      price: "$12",
      rating: 4.6,
      sales: "5K+",
      category: "Sound Effects",
      img: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=600&q=80",
    },
    {
      id: 6,
      title: "App Notification Logos & Idents",
      author: "AudioBranding",
      price: "$18",
      rating: 4.8,
      sales: "15K+",
      category: "Logos & Idents",
      img: "https://images.unsplash.com/photo-1516223725307-6f76b9ec8742?auto=format&fit=crop&w=600&q=80",
    },
  ];

  const getFilteredItems = () => {
    let filtered = dummyAudio.filter((item) => {
      if (type === "All Items") return true;
      return item.category.toLowerCase().includes(type.toLowerCase()) || 
             item.title.toLowerCase().includes(type.toLowerCase());
    });
    
    if (filtered.length < 6) {
      const otherItems = dummyAudio.filter(t => !filtered.includes(t));
      filtered = [...filtered, ...otherItems].slice(0, 6);
    }
    return filtered.slice(0, 6);
  };

  const filteredAudio = getFilteredItems();

  const [currentPage, setCurrentPage] = React.useState(1);

  return (
    <div className="bg-[#f8f9fa] min-h-screen pb-16 font-[Poppins]">
      {/* Banner Section */}
      <div className="bg-[#1a1a1a] text-white py-16 px-4 relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img src="https://images.unsplash.com/photo-1507838153414-b4b713384a76?auto=format&fit=crop&w=1500&q=80" alt="audio background" className="w-full h-full object-cover" />
        </div>
        <div className="container mx-auto relative z-10 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Royalty Free Audio & Sound Effects
          </h1>
          <p className="text-lg text-gray-300 mb-8 max-w-2xl mx-auto">
            Discover thousands of royalty-free background music tracks and sound effects for your educational apps and videos.
          </p>
          <div className="max-w-3xl mx-auto flex flex-col sm:flex-row gap-3 sm:gap-0 px-4 sm:px-0">
            <input
              type="text"
              placeholder={`Search in ${type}...`}
              className="w-full px-6 py-4 rounded-lg sm:rounded-none sm:rounded-l-lg text-gray-800 focus:outline-none text-lg border border-transparent focus:border-[#0f62fe]"
            />
            <button className="bg-[#0f62fe] hover:bg-blue-700 text-white px-8 py-4 rounded-lg sm:rounded-none sm:rounded-r-lg font-semibold transition-colors flex justify-center items-center gap-2">
              <Search size={20} />
              Search
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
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
                <li className="flex items-center justify-between hover:text-[#0f62fe] cursor-pointer">
                  <span>Music</span>
                  <span className="bg-gray-100 px-2 py-0.5 rounded text-xs">8,402</span>
                </li>
                <li className="flex items-center justify-between text-[#0f62fe] font-medium cursor-pointer">
                  <span>{type === "All Items" ? "Audio Tracks" : type}</span>
                  <span className="bg-blue-50 px-2 py-0.5 rounded text-xs">3,245</span>
                </li>
                <li className="flex items-center justify-between hover:text-[#0f62fe] cursor-pointer">
                  <span>Sound Effects</span>
                  <span className="bg-gray-100 px-2 py-0.5 rounded text-xs">12,112</span>
                </li>
                <li className="flex items-center justify-between hover:text-[#0f62fe] cursor-pointer">
                  <span>Logos & Idents</span>
                  <span className="bg-gray-100 px-2 py-0.5 rounded text-xs">1,856</span>
                </li>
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
            {filteredAudio.map((item) => (
              <div key={item.id} className="bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow border border-gray-100 flex flex-col">
                <div className="relative h-48 overflow-hidden group">
                  <img 
                    src={item.img} 
                    alt={item.title} 
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3">
                    <button className="bg-white text-gray-800 px-4 py-2 rounded font-medium text-sm hover:bg-gray-100">Live Preview</button>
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
                        <ShoppingCart size={16} />
                        Add to Cart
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
