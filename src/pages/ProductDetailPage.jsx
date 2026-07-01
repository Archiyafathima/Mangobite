//============
//Old Code====
//============

// import React, { useState, useEffect } from 'react';
// import { useParams, Link } from 'react-router-dom';
// import { ShoppingCart, Heart, Share2, Star, ChevronRight, Sparkles, Shield, Truck } from 'lucide-react';
// import { productAPI, galleryAPI } from '../services/api';
// import productDatabase from '../data/products';
// import { useCart } from '../context/CartContext';
// import { useWishlist } from '../context/WishlistContext';

// const ProductDetailPage = () => {
//   const { id } = useParams();
//   const { addToCart } = useCart();
//   const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist();
//   const [product, setProduct] = useState(null);
//   const [gallery, setGallery] = useState([]);
//   const [selectedImage, setSelectedImage] = useState(0);
//   const [quantity, setQuantity] = useState(1);
//   const [loading, setLoading] = useState(true);

//   // Check if product is in wishlist
//   const inWishlist = product ? isInWishlist(product.product_id) : false;

//   // Use product database
//   const staticProduct = productDatabase[id] || productDatabase[1];

//   useEffect(() => {
//     fetchProductDetails();
//   }, [id]);

//   const fetchProductDetails = async () => {
//     try {
//       // Load static product immediately
//       setProduct(staticProduct);
//       setGallery(staticProduct.images.map((url, idx) => ({ id: idx, imageUrl: url })));
//       setLoading(false);

//       // Try to fetch from backend in background
//       const productRes = await productAPI.getById(id).catch(() => null);
//       const galleryRes = await galleryAPI.getByProductId(id).catch(() => null);

//       if (productRes && productRes.data) {
//         console.log('✅ Backend connected! Loading product details');
//         setProduct(productRes.data);

//         if (galleryRes && galleryRes.data) {
//           setGallery(galleryRes.data);
//         }
//       }
//     } catch (error) {
//       console.error('Error fetching product:', error);
//       setProduct(staticProduct);
//       setGallery(staticProduct.images.map((url, idx) => ({ id: idx, imageUrl: url })));
//       setLoading(false);
//     }
//   };

//   const handleAddToCart = () => {
//     for (let i = 0; i < quantity; i++) {
//       addToCart(product);
//     }
//   };

//   const handleWishlistToggle = () => {
//     if (inWishlist) {
//       removeFromWishlist(product.product_id);
//     } else {
//       addToWishlist(product);
//     }
//   };

//   const images = gallery.length > 0
//     ? gallery.map(g => g.imageUrl)
//     : (product?.images || [product?.image]);

//   const discount = product?.originalPrice
//     ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
//     : 0;

//   if (loading) {
//     return (
//       <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center">
//         <div className="text-center">
//           <div className="relative">
//             <div className="w-16 h-16 border-4 border-amber-500/20 border-t-amber-500 rounded-full animate-spin mx-auto mb-4"></div>
//             <div className="absolute inset-0 w-16 h-16 border-4 border-amber-500/10 rounded-full animate-pulse mx-auto"></div>
//           </div>
//           <p className="text-gray-600 font-medium">Loading product...</p>
//         </div>
//       </div>
//     );
//   }

//   if (!product) {
//     return (
//       <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center">
//         <div className="text-center">
//           <p className="text-gray-600 mb-4">Product not found</p>
//           <Link to="/" className="text-amber-600 hover:text-amber-700 font-semibold">← Back to Home</Link>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
//       {/* Custom Fonts */}
//       <style>{`
//         @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@600;700;800&family=Inter:wght@400;500;600;700&display=swap');
//         . { font-family: 'Playfair Display', serif; }
//       `}</style>

//       {/* Breadcrumb */}
//       <div className="bg-white border-b border-gray-200 shadow-sm">
//         <div className="container mx-auto px-4 py-4">
//           <div className="flex items-center gap-2 text-sm text-gray-600">
//             <Link to="/" className="hover:text-amber-600 transition">Home</Link>
//             <ChevronRight className="w-4 h-4" />
//             <Link to="/products" className="hover:text-amber-600 transition">Products</Link>
//             <ChevronRight className="w-4 h-4" />
//             <span className="text-gray-900 font-semibold">{product.name}</span>
//           </div>
//         </div>
//       </div>

//       <div className="container mx-auto px-4 py-12">
//         <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
//           {/* Left - Product Images */}
//           <div className="space-y-4">
//             {/* Main Image */}
//             <div className="bg-white rounded-3xl p-8 shadow-lg border-2 border-amber-100 relative overflow-hidden group">
//               {/* Discount Badge */}
//               {discount > 0 && (
//                 <div className="absolute top-6 right-6 z-10 bg-gradient-to-r from-red-500 to-red-600
//                              text-white px-6 py-3 rounded-2xl shadow-xl transform rotate-3">
//                   <p className="font-bold text-lg">{discount}% OFF</p>
//                 </div>
//               )}

//               {/* Best Seller Badge */}
//               <div className="absolute top-6 left-6 z-10 bg-gradient-to-r from-amber-500 to-yellow-600
//                            text-white px-4 py-2 rounded-xl shadow-lg flex items-center gap-2">
//                 <Sparkles className="w-4 h-4" />
//                 <span className="font-semibold text-sm">Best Seller</span>
//               </div>

//               <img
//                 src={images[selectedImage]}
//                 alt={product.name}
//                 className="w-full h-[500px] object-contain transform group-hover:scale-105 transition-transform duration-700"
//                 onError={(e) => {
//                   e.target.src = 'https://via.placeholder.com/500?text=Product+Image';
//                 }}
//               />
//             </div>

//             {/* Thumbnail Gallery */}
//             {images.length > 1 && (
//               <div className="grid grid-cols-4 gap-3">
//                 {images.map((img, index) => (
//                   <button
//                     key={index}
//                     onClick={() => setSelectedImage(index)}
//                     className={`bg-white rounded-2xl p-3 border-3 transition-all duration-300 hover:scale-105 ${
//                       selectedImage === index
//                         ? 'border-amber-500 shadow-lg shadow-amber-200'
//                         : 'border-gray-200 hover:border-amber-300'
//                     }`}
//                   >
//                     <img
//                       src={img}
//                       alt=""
//                       className="w-full h-20 object-contain"
//                       onError={(e) => {
//                         e.target.src = 'https://via.placeholder.com/100';
//                       }}
//                     />
//                   </button>
//                 ))}
//               </div>
//             )}
//           </div>

//           {/* Right - Product Details */}
//           <div className="space-y-6">
//             <div className="bg-white rounded-3xl p-8 shadow-lg border border-gray-100">
//               {/* Product Name */}
//               <h1 className=" text-4xl font-bold text-gray-900 mb-4">{product.name}</h1>

//               {/* Rating */}
//               <div className="flex items-center gap-4 mb-6 pb-6 border-b border-gray-200">
//                 <div className="flex items-center gap-1">
//                   {[...Array(5)].map((_, i) => (
//                     <Star
//                       key={i}
//                       className={`w-5 h-5 ${
//                         i < Math.floor(product.rating || 4.5)
//                           ? 'fill-amber-400 text-amber-400'
//                           : 'text-gray-300'
//                       }`}
//                     />
//                   ))}
//                 </div>
//                 <span className="text-sm text-gray-600 font-medium">
//                   {product.rating || 4.5} ({product.reviews || 1234} reviews)
//                 </span>
//               </div>

//               {/* Price */}
//               <div className="mb-8">
//                 <div className="flex items-center gap-4 mb-3">
//                   <span className="text-5xl font-bold text-gray-900">
//                     ₹{product.price?.toLocaleString()}
//                   </span>
//                   {product.originalPrice && (
//                     <>
//                       <span className="text-2xl text-gray-400 line-through">
//                         ₹{product.originalPrice.toLocaleString()}
//                       </span>
//                       <span className="bg-green-100 text-green-700 text-lg font-bold px-4 py-2 rounded-xl">
//                         Save {discount}%
//                       </span>
//                     </>
//                   )}
//                 </div>
//                 {product.originalPrice && (
//                   <p className="text-green-600 font-semibold text-lg">
//                     You save ₹{(product.originalPrice - product.price).toLocaleString()}!
//                   </p>
//                 )}
//               </div>

//               {/* Description */}
//               {product.description && (
//                 <div className="mb-8 p-6 bg-amber-50 rounded-2xl border border-amber-100">
//                   <h3 className="font-bold text-gray-900 mb-3 text-lg">About this product</h3>
//                   <p className="text-gray-700 leading-relaxed">
//                     {product.description}
//                   </p>
//                 </div>
//               )}

//               {/* Stock Status */}
//               <div className="mb-6">
//                 {product.stock > 0 ? (
//                   <div className="flex items-center gap-2 text-green-600 bg-green-50 px-4 py-3 rounded-xl">
//                     <div className="w-2 h-2 bg-green-600 rounded-full animate-pulse"></div>
//                     <span className="font-semibold">In Stock ({product.stock} units available)</span>
//                   </div>
//                 ) : (
//                   <div className="flex items-center gap-2 text-red-600 bg-red-50 px-4 py-3 rounded-xl">
//                     <span className="font-semibold">Out of Stock</span>
//                   </div>
//                 )}
//               </div>

//               {/* Quantity Selector */}
//               <div className="mb-8">
//                 <label className="block text-sm font-bold text-gray-900 mb-3">
//                   Quantity
//                 </label>
//                 <div className="flex items-center gap-4">
//                   <div className="flex items-center gap-3 bg-gray-100 rounded-xl p-2">
//                     <button
//                       onClick={() => setQuantity(Math.max(1, quantity - 1))}
//                       className="w-12 h-12 rounded-xl bg-white hover:bg-amber-500 hover:text-white
//                                transition-all duration-300 font-bold text-xl shadow-sm"
//                     >
//                       -
//                     </button>
//                     <span className="w-16 text-center font-bold text-2xl">{quantity}</span>
//                     <button
//                       onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
//                       className="w-12 h-12 rounded-xl bg-white hover:bg-amber-500 hover:text-white
//                                transition-all duration-300 font-bold text-xl shadow-sm"
//                     >
//                       +
//                     </button>
//                   </div>
//                   <span className="text-gray-600 text-sm">
//                     Total: <span className="font-bold text-amber-600 text-lg">
//                       ₹{(product.price * quantity).toLocaleString()}
//                     </span>
//                   </span>
//                 </div>
//               </div>

//               {/* Action Buttons */}
//               <div className="flex gap-4 mb-8">
//                 <button
//                   onClick={handleAddToCart}
//                   disabled={product.stock === 0}
//                   className="flex-1 bg-gradient-to-r from-amber-500 to-yellow-600 hover:from-amber-600 hover:to-yellow-700
//                            text-white py-5 rounded-2xl font-bold text-lg shadow-xl hover:shadow-2xl
//                            transition-all duration-300 disabled:bg-gray-300 disabled:cursor-not-allowed
//                            flex items-center justify-center gap-3 transform hover:scale-105"
//                 >
//                   <ShoppingCart className="w-6 h-6" />
//                   Add to Cart
//                 </button>
//                 <button
//                   onClick={handleWishlistToggle}
//                   className={`w-16 h-16 border-2 rounded-2xl transition-all duration-300
//                            flex items-center justify-center hover:scale-110 transform ${
//                     inWishlist
//                       ? 'bg-red-500 border-red-500 text-white hover:bg-red-600'
//                       : 'border-amber-500 text-amber-600 hover:bg-amber-50'
//                   }`}
//                 >
//                   <Heart className={`w-6 h-6 ${inWishlist ? 'fill-current' : ''}`} />
//                 </button>
//                 <button className="w-16 h-16 border-2 border-amber-500 text-amber-600 rounded-2xl
//                                  hover:bg-amber-50 transition-all duration-300 flex items-center justify-center
//                                  hover:scale-110 transform">
//                   <Share2 className="w-6 h-6" />
//                 </button>
//               </div>

//               {/* Trust Badges */}
//               <div className="grid grid-cols-3 gap-3">
//                 <div className="bg-amber-50 p-4 rounded-xl text-center border border-amber-100">
//                   <Shield className="w-6 h-6 text-amber-600 mx-auto mb-2" />
//                   <p className="text-xs font-semibold text-gray-700">Secure Payment</p>
//                 </div>
//                 <div className="bg-amber-50 p-4 rounded-xl text-center border border-amber-100">
//                   <Truck className="w-6 h-6 text-amber-600 mx-auto mb-2" />
//                   <p className="text-xs font-semibold text-gray-700">Free Shipping</p>
//                 </div>
//                 <div className="bg-amber-50 p-4 rounded-xl text-center border border-amber-100">
//                   <Sparkles className="w-6 h-6 text-amber-600 mx-auto mb-2" />
//                   <p className="text-xs font-semibold text-gray-700">Premium Quality</p>
//                 </div>
//               </div>
//             </div>

//             {/* Features */}
//             {staticProduct.features && (
//               <div className="bg-white rounded-3xl p-8 shadow-lg border border-gray-100">
//                 <h3 className=" text-2xl font-bold mb-6 text-gray-900">Key Features</h3>
//                 <ul className="space-y-3">
//                   {staticProduct.features.map((feature, index) => (
//                     <li key={index} className="flex items-center gap-3 text-gray-700">
//                       <div className="w-2 h-2 rounded-full bg-gradient-to-r from-amber-500 to-yellow-600"></div>
//                       <span className="font-medium">{feature}</span>
//                     </li>
//                   ))}
//                 </ul>
//               </div>
//             )}

//             {/* Specifications */}
//             {staticProduct.specifications && (
//               <div className="bg-white rounded-3xl p-8 shadow-lg border border-gray-100">
//                 <h3 className=" text-2xl font-bold mb-6 text-gray-900">Specifications</h3>
//                 <div className="space-y-3">
//                   {Object.entries(staticProduct.specifications).map(([key, value]) => (
//                     <div key={key} className="flex justify-between py-3 border-b border-gray-100 last:border-0">
//                       <span className="text-gray-600 font-medium">{key}</span>
//                       <span className="font-bold text-gray-900">{value}</span>
//                     </div>
//                   ))}
//                 </div>
//               </div>
//             )}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default ProductDetailPage;

//================
//New Code
//================

import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { ShoppingCart, Heart, Star } from "lucide-react";
import productDatabase from "../data/products";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";

const ProductDetailPage = () => {
  const { id } = useParams();
  const { addToCart } = useCart();
  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist();

  const [product, setProduct] = useState(null);
  const [selectedImage, setSelectedImage] = useState(0);

  // 🔍 Magnifier state
  const [showZoom, setShowZoom] = useState(false);
  const [lens, setLens] = useState({ x: 0, y: 0 });
  const [bgPos, setBgPos] = useState("50% 50%");

  const staticProduct = productDatabase[id] || productDatabase[1];
  const inWishlist = product ? isInWishlist(product.product_id) : false;

  useEffect(() => {
    setProduct(staticProduct);
  }, [id]);

  if (!product) return null;

  const images = product.images || [];
  const lensSize = 120;

  /* ================= MOUSE MOVE ================= */
  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();

    let x = e.clientX - rect.left;
    let y = e.clientY - rect.top;

    x = Math.max(lensSize / 2, Math.min(x, rect.width - lensSize / 2));
    y = Math.max(lensSize / 2, Math.min(y, rect.height - lensSize / 2));

    setLens({ x: x - lensSize / 2, y: y - lensSize / 2 });

    setBgPos(`${(x / rect.width) * 100}% ${(y / rect.height) * 100}%`);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* ================= IMAGE SECTION ================= */}
          <div>
            <div
              className="relative w-[420px] h-[420px] bg-white border rounded-xl overflow-hidden cursor-crosshair"
              onMouseEnter={() => setShowZoom(true)}
              onMouseLeave={() => setShowZoom(false)}
              onMouseMove={handleMouseMove}
            >
              <img
                src={images[selectedImage]}
                alt={product.name}
                className="w-full h-full object-cover"
              />

              {/* 🔲 LENS */}
              {showZoom && (
                <div
                  className="absolute border-2 border-blue-500 bg-blue-200/30 pointer-events-none"
                  style={{
                    width: lensSize,
                    height: lensSize,
                    left: lens.x,
                    top: lens.y,
                  }}
                />
              )}
            </div>

            {/* THUMBNAILS */}
            <div className="grid grid-cols-4 gap-3 mt-4">
              {images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedImage(idx)}
                  className={`border rounded-lg p-2 ${
                    selectedImage === idx
                      ? "border-amber-500"
                      : "border-gray-200"
                  }`}
                >
                  <img
                    src={img}
                    className="h-20 w-full object-contain"
                    alt=""
                  />
                </button>
              ))}
            </div>
          </div>

          {/* ================= RIGHT PANEL ================= */}
          <div className="relative">
            {/* ---------- DESCRIPTION PANEL ---------- */}
            {!showZoom && (
              <div className="bg-white p-8 rounded-xl shadow min-h-[420px]">
                <h1 className="text-3xl font-bold mb-4">{product.name}</h1>

                <div className="flex gap-2 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-5 h-5 ${
                        i < 4
                          ? "fill-amber-400 text-amber-400"
                          : "text-gray-300"
                      }`}
                    />
                  ))}
                </div>

                <div className="mb-6 text-4xl font-bold">
                  ₹{product.price?.toLocaleString()}
                </div>

                <p className="text-gray-700 mb-6">{product.description}</p>

                <div className="flex gap-4 items-center">
                  <button
                    onClick={() => addToCart(product)}
                    className="flex-1 bg-amber-500 hover:bg-amber-600 text-white py-4 rounded-xl font-bold"
                  >
                    <ShoppingCart className="inline mr-2" />
                    Add to Cart
                  </button>

                  <button
                    onClick={() =>
                      inWishlist
                        ? removeFromWishlist(product.product_id)
                        : addToWishlist(product)
                    }
                    className={`w-14 h-14 flex items-center justify-center rounded-xl border ${
                      inWishlist
                        ? "bg-red-500 text-white"
                        : "border-amber-500 text-amber-600"
                    }`}
                  >
                    <Heart
                      size={22}
                      className={inWishlist ? "fill-current" : ""}
                    />
                  </button>
                </div>
              </div>
            )}

            {/* ---------- MAGNIFIER PANEL ---------- */}
            {showZoom && (
              <div
                className="bg-white p-8 rounded-xl shadow min-h-[420px]"
                style={{
                  backgroundImage: `url(${images[selectedImage]})`,
                  backgroundRepeat: "no-repeat",
                  backgroundSize: "400%",
                  backgroundPosition: bgPos,
                }}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailPage;
