import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Sparkles, ArrowRight } from "lucide-react";

const CategoriesPage = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect((e) => {
    handleCategoriesData();
  }, []);

  const handleCategoriesData = async (e) => {
    try {
      const res = await fetch("/api/categories", {
        method: "GET",
      });

      const data = await res.json();
      console.log(data);
      if (data.success == false) {
        console.log(data.errMessage);
        return;
      }
      setCategories(data);
    } catch (err) {
      console.log(err.message);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 py-12">
      {/* Custom Fonts */}

      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className=" text-5xl md:text-6xl font-bold text-gray-900 mb-4">
            Shop by <span className="text-amber-600">Category</span>
          </h1>
          <div className="w-32 h-1.5 bg-gradient-to-r from-amber-500 to-yellow-600 rounded-full mx-auto mb-6"></div>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Explore our wide range of electronics and home appliances. Find
            exactly what you need!
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {categories.map((category, index) => (
            <Link
              key={index}
              to={category.path}
              className={`group relative bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl 
                       transition-all duration-500 transform hover:-translate-y-3 border-2 border-transparent
                       hover:border-amber-200 ${
                         !category.clickable && "opacity-75"
                       }`}
            >
              <div className="aspect-square relative overflow-hidden">
                {/* Image */}
                <img
                  src={category.categoryImageUrl}
                  alt={category.categoryName}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />

                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>

                {/* Hot Badge */}
                {category.productCount > 0 && (
                  <div
                    className="absolute top-4 right-4 bg-gradient-to-r from-amber-500 to-yellow-600 
                               text-white px-4 py-2 rounded-xl text-sm font-bold flex items-center gap-2 shadow-xl"
                  >
                    <Sparkles className="w-4 h-4" />
                    Hot
                  </div>
                )}

                {/* Category Info */}
                <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                  <h3 className=" text-3xl font-bold mb-2 group-hover:text-amber-400 transition">
                    {category.categoryName}
                  </h3>
                  <p className="text-sm opacity-90 font-semibold">
                    {category.productCount} Products
                  </p>
                </div>
              </div>

              {/* Explore Button */}
              {category.productCount > 0 && (
                <div className="p-5 bg-gradient-to-r from-amber-50 to-yellow-50 border-t border-amber-100 text-center">
                  <span
                    className="text-amber-600 font-bold text-lg group-hover:text-amber-700 
                               inline-flex items-center gap-2 group-hover:gap-3 transition-all"
                  >
                    Explore Now
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </span>
                </div>
              )}

              {!category.productCount && (
                <div className="p-5 bg-gray-100 border-t border-gray-200 text-center">
                  <span className="text-slate-700 font-semibold">
                    Coming Soon
                  </span>
                </div>
              )}
            </Link>
          ))}
        </div>

        {/* CTA Section */}
        <div className="mt-16 bg-gradient-to-r from-amber-500 to-yellow-600 rounded-3xl p-12 text-center text-white shadow-2xl">
          <h2 className=" text-4xl font-bold mb-4">
            Can't Find What You're Looking For?
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Browse all our products or contact our support team
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Link
              to="/products"
              className="px-8 py-4 bg-white text-amber-600 rounded-2xl font-bold text-lg 
                       hover:bg-gray-100 transition-all shadow-lg transform hover:scale-105"
            >
              View All Products
            </Link>
            <Link
              to="/contact"
              className="px-8 py-4 bg-white/20 backdrop-blur-sm text-white rounded-2xl font-bold text-lg 
                       hover:bg-white/30 transition-all border-2 border-white/50 transform hover:scale-105"
            >
              Contact Support
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CategoriesPage;
