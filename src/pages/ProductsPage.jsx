import React, { useState, useEffect } from "react";
import { useSearchParams, Link } from "react-router-dom";
import {
  Filter,
  SlidersHorizontal,
  X,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { productAPI } from "../services/api";
import productDatabase from "../data/products";
import ProductCard from "../components/ProductCard";

const ProductsPage = () => {
  const [searchParams] = useSearchParams();
  const searchQuery = searchParams.get("search") || "";
  const categoryQuery = searchParams.get("category") || "";

  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState(categoryQuery);
  const [priceRange, setPriceRange] = useState("all");
  const [sortBy, setSortBy] = useState("featured");
  const [showMobileFilters, setShowMobileFilters] = useState(false);

  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const [productsPerPage, setProductsPerPage] = useState(12); // Default 12 products per page

  // All static products including all categories
  //const staticProducts = Object.values(productDatabase);

  //console.log(staticProducts);
  //console.log(products);

  const categories = [
    "All",
    "Mobile",
    "Laptops",
    "Electronics",
    "Home Appliances",
    "Watches",
  ];

  // Calculate pagination values
  const indexOfLastProduct = currentPage * productsPerPage;
  const indexOfFirstProduct = indexOfLastProduct - productsPerPage;
  const currentProducts = filteredProducts.slice(
    indexOfFirstProduct,
    indexOfLastProduct,
  );

  const totalPages = Math.ceil(filteredProducts.length / productsPerPage);

  useEffect(() => {
    fetchProducts();
  }, []);

  useEffect(() => {
    applyFilters();
    setCurrentPage(1);
  }, [products, searchQuery, selectedCategory, priceRange, sortBy]);

  const fetchProducts = async () => {
    try {
      // Load static products immediately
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
    } catch (error) {
      console.error("Error:", error);
      setLoading(false);
    }
  };

  const applyFilters = () => {
    let filtered = [...products];
    //console.log("filtered : ", filtered);

    // Search filter
    if (searchQuery) {
      filtered = filtered.filter(
        (product) =>
          product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          product.category.toLowerCase().includes(searchQuery.toLowerCase()),
      );
    }

    //console.log(" selectedCategory : ", selectedCategory);

    // Category filter
    if (selectedCategory && selectedCategory !== "All") {
      //console.log(selectedCategory);
      filtered = filtered.filter(
        (product) => product.category.categoryName === selectedCategory,
      );
    }

    // Price range filter
    if (priceRange !== "all") {
      if (priceRange === "under25k") {
        filtered = filtered.filter((p) => p.price < 25000);
      } else if (priceRange === "25k-50k") {
        filtered = filtered.filter((p) => p.price >= 25000 && p.price < 50000);
      } else if (priceRange === "50k-100k") {
        filtered = filtered.filter((p) => p.price >= 50000 && p.price < 100000);
      } else if (priceRange === "above100k") {
        filtered = filtered.filter((p) => p.price >= 100000);
      }
    }

    // Sort
    if (sortBy === "price-low") {
      filtered.sort((a, b) => a.price - b.price);
    } else if (sortBy === "price-high") {
      filtered.sort((a, b) => b.price - a.price);
    } else if (sortBy === "name") {
      filtered.sort((a, b) => a.name.localeCompare(b.name));
    }

    setFilteredProducts(filtered);
  };

  const clearAllFilters = () => {
    setSelectedCategory("");
    setPriceRange("all");
    setSortBy("featured");
    setCurrentPage(1);
  };

  // Pagination handlers
  const goToPage = (pageNumber) => {
    setCurrentPage(pageNumber);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const nextPage = () => {
    if (currentPage < totalPages) {
      setCurrentPage(currentPage + 1);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const prevPage = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  // Generate page numbers for pagination
  const getPageNumbers = () => {
    const pageNumbers = [];
    const maxVisiblePages = 5;

    if (totalPages <= maxVisiblePages) {
      for (let i = 1; i <= totalPages; i++) {
        pageNumbers.push(i);
      }
    } else {
      let startPage = Math.max(
        currentPage - Math.floor(maxVisiblePages / 2),
        1,
      );
      let endPage = startPage + maxVisiblePages - 1;

      if (endPage > totalPages) {
        endPage = totalPages;
        startPage = Math.max(endPage - maxVisiblePages + 1, 1);
      }

      for (let i = startPage; i <= endPage; i++) {
        pageNumbers.push(i);
      }
    }

    return pageNumbers;
  };

  // Products per page options
  const productsPerPageOptions = [12, 24, 36, 48];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-2">
            {searchQuery ? (
              <>
                Search results for{" "}
                <span className="text-amber-600">"{searchQuery}"</span>
              </>
            ) : (
              <>
                All <span className="text-amber-600">Products</span>
              </>
            )}
          </h1>
          <div className="flex items-center justify-between">
            {/* Mobile Filter Toggle */}
            <button
              onClick={() => setShowMobileFilters(!showMobileFilters)}
              className="lg:hidden flex items-center gap-2 px-4 py-2 bg-amber-500 text-white rounded-xl font-semibold"
            >
              <SlidersHorizontal className="w-4 h-4" />
              Filters
            </button>
          </div>
          <div className="w-24 h-1 bg-gradient-to-r from-amber-500 to-yellow-600 rounded-full mt-3"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Filters Sidebar */}
          <div
            className={`lg:col-span-1 ${
              showMobileFilters ? "block" : "hidden lg:block"
            }`}
          >
            <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 sticky top-24">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-2">
                  <SlidersHorizontal className="w-5 h-5 text-amber-600" />
                  <h2 className="text-xl font-bold text-gray-900">Filters</h2>
                </div>
                <button
                  onClick={() => setShowMobileFilters(false)}
                  className="lg:hidden text-gray-500 hover:text-gray-700"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Category Filter */}
              <div className="mb-6">
                <h3 className="font-semibold text-gray-900 mb-3">Category</h3>
                <div className="space-y-2">
                  {categories.map((category) => (
                    <button
                      key={category}
                      onClick={() => {
                        setSelectedCategory(category === "All" ? "" : category);
                        setShowMobileFilters(false);
                      }}
                      className={`w-full text-left px-4 py-3 rounded-xl transition-all duration-300 font-medium ${
                        (category === "All" && !selectedCategory) ||
                        selectedCategory === category
                          ? "bg-gradient-to-r from-amber-500 to-yellow-600 text-white shadow-lg"
                          : "hover:bg-amber-50 text-gray-700"
                      }`}
                    >
                      {category}
                    </button>
                  ))}
                </div>
              </div>

              {/* Price Range Filter */}
              <div className="mb-6">
                <h3 className="font-semibold text-gray-900 mb-3">
                  Price Range
                </h3>
                <select
                  value={priceRange}
                  onChange={(e) => setPriceRange(e.target.value)}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl 
                           focus:outline-none focus:border-amber-500 transition-colors
                           font-medium text-gray-700"
                >
                  <option value="all">All Prices</option>
                  <option value="under25k">Under ₹25,000</option>
                  <option value="25k-50k">₹25,000 - ₹50,000</option>
                  <option value="50k-100k">₹50,000 - ₹1,00,000</option>
                  <option value="above100k">Above ₹1,00,000</option>
                </select>
              </div>

              {/* Sort By */}
              <div className="mb-6">
                <h3 className="font-semibold text-gray-900 mb-3">Sort By</h3>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl 
                           focus:outline-none focus:border-amber-500 transition-colors
                           font-medium text-gray-700"
                >
                  <option value="featured">Featured</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="name">Name: A to Z</option>
                </select>
              </div>

              {/* Products Per Page */}
              <div className="mb-6">
                <h3 className="font-semibold text-gray-900 mb-3">
                  Products Per Page
                </h3>
                <select
                  value={productsPerPage}
                  onChange={(e) => {
                    setProductsPerPage(Number(e.target.value));
                    setCurrentPage(1); // Reset to first page when changing per page
                  }}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl 
                           focus:outline-none focus:border-amber-500 transition-colors
                           font-medium text-gray-700"
                >
                  {productsPerPageOptions.map((option) => (
                    <option key={option} value={option}>
                      {option} products
                    </option>
                  ))}
                </select>
              </div>

              {/* Clear Filters */}
              <button
                onClick={clearAllFilters}
                className="w-full py-3 border-2 border-amber-500 text-amber-600 rounded-xl 
                         hover:bg-amber-50 transition-all duration-300 font-semibold"
              >
                Clear All Filters
              </button>
            </div>
          </div>

          {/* Products Grid */}
          <div className="lg:col-span-3">
            {loading ? (
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-6">
                {[...Array(9)].map((_, i) => (
                  <div
                    key={i}
                    className="bg-white rounded-2xl p-4 animate-pulse shadow-sm"
                  >
                    <div className="bg-gray-200 h-48 rounded-xl mb-4"></div>
                    <div className="bg-gray-200 h-4 rounded mb-2"></div>
                    <div className="bg-gray-200 h-6 rounded"></div>
                  </div>
                ))}
              </div>
            ) : filteredProducts.length > 0 ? (
              <>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-6">
                  {currentProducts.map((product) => (
                    <ProductCard key={product.product_id} product={product} />
                  ))}
                </div>

                {/* Pagination Controls */}
                {totalPages > 1 && (
                  <div className="mt-12">
                    <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                      {/* Page info */}
                      <div className="text-gray-600 font-medium">
                        Page {currentPage} of {totalPages} •{" "}
                        {filteredProducts.length} products
                      </div>

                      {/* Pagination buttons */}
                      <div className="flex items-center gap-2">
                        {/* Previous button */}
                        <button
                          onClick={prevPage}
                          disabled={currentPage === 1}
                          className={`flex items-center gap-2 px-4 py-2 rounded-xl font-medium transition-all duration-300 ${
                            currentPage === 1
                              ? "text-gray-400 cursor-not-allowed"
                              : "text-amber-600 hover:bg-amber-50 hover:text-amber-700"
                          }`}
                        >
                          <ChevronLeft className="w-4 h-4" />
                          Previous
                        </button>

                        {/* Page numbers */}
                        <div className="flex items-center gap-1">
                          {getPageNumbers().map((pageNumber) => (
                            <button
                              key={pageNumber}
                              onClick={() => goToPage(pageNumber)}
                              className={`min-w-[40px] h-10 flex items-center justify-center rounded-xl font-medium transition-all duration-300 ${
                                currentPage === pageNumber
                                  ? "bg-gradient-to-r from-amber-500 to-yellow-600 text-white shadow-lg"
                                  : "text-gray-700 hover:bg-amber-50 hover:text-amber-600"
                              }`}
                            >
                              {pageNumber}
                            </button>
                          ))}

                          {/* Ellipsis for many pages */}
                          {totalPages > 5 && currentPage < totalPages - 2 && (
                            <span className="px-2 text-gray-500">...</span>
                          )}

                          {/* Last page button if not shown */}
                          {totalPages > 5 && currentPage < totalPages - 1 && (
                            <button
                              onClick={() => goToPage(totalPages)}
                              className={`min-w-[40px] h-10 flex items-center justify-center rounded-xl font-medium transition-all duration-300 ${
                                currentPage === totalPages
                                  ? "bg-gradient-to-r from-amber-500 to-yellow-600 text-white shadow-lg"
                                  : "text-gray-700 hover:bg-amber-50 hover:text-amber-600"
                              }`}
                            >
                              {totalPages}
                            </button>
                          )}
                        </div>

                        {/* Next button */}
                        <button
                          onClick={nextPage}
                          disabled={currentPage === totalPages}
                          className={`flex items-center gap-2 px-4 py-2 rounded-xl font-medium transition-all duration-300 ${
                            currentPage === totalPages
                              ? "text-gray-400 cursor-not-allowed"
                              : "text-amber-600 hover:bg-amber-50 hover:text-amber-700"
                          }`}
                        >
                          Next
                          <ChevronRight className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    {/* Mobile pagination (simplified) */}
                    <div className="mt-6 flex items-center justify-center gap-4 sm:hidden">
                      <button
                        onClick={prevPage}
                        disabled={currentPage === 1}
                        className={`px-4 py-2 rounded-xl font-medium ${
                          currentPage === 1
                            ? "text-gray-400 cursor-not-allowed"
                            : "text-amber-600 hover:bg-amber-50"
                        }`}
                      >
                        ← Prev
                      </button>
                      <span className="text-gray-700 font-medium">
                        {currentPage} / {totalPages}
                      </span>
                      <button
                        onClick={nextPage}
                        disabled={currentPage === totalPages}
                        className={`px-4 py-2 rounded-xl font-medium ${
                          currentPage === totalPages
                            ? "text-gray-400 cursor-not-allowed"
                            : "text-amber-600 hover:bg-amber-50"
                        }`}
                      >
                        Next →
                      </button>
                    </div>
                  </div>
                )}
              </>
            ) : (
              <div className="bg-white rounded-2xl p-12 text-center shadow-lg border border-gray-100">
                <div className="w-24 h-24 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Filter className="w-12 h-12 text-amber-600" />
                </div>
                <h3 className="text-3xl font-bold text-gray-900 mb-3">
                  No products found
                </h3>
                <p className="text-gray-600 text-lg mb-8">
                  Try adjusting your filters or search query
                </p>
                <div className="flex gap-4 justify-center">
                  <button
                    onClick={clearAllFilters}
                    className="px-6 py-3 border-2 border-amber-500 text-amber-600 rounded-xl 
                             hover:bg-amber-50 transition-all duration-300 font-semibold"
                  >
                    Clear Filters
                  </button>
                  <Link
                    to="/"
                    className="px-6 py-3 bg-gradient-to-r from-amber-500 to-yellow-600 text-white 
                             rounded-xl hover:shadow-lg transition-all duration-300 font-semibold"
                  >
                    Browse All Products
                  </Link>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductsPage;
