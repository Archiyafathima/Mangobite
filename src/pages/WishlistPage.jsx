//==============
//Old code------
//==============

// import React from 'react';
// import { Link } from 'react-router-dom';
// import { Heart, ShoppingCart, Trash2, Sparkles } from 'lucide-react';
// import { useCart } from '../context/CartContext';
// import { useWishlist } from '../context/WishlistContext';

// const WishlistPage = () => {
//   const { addToCart } = useCart();
//   const { wishlist, removeFromWishlist } = useWishlist();

//   const moveToCart = (product) => {
//     addToCart(product);
//     removeFromWishlist(product.product_id);
//   };

//   if (wishlist.length === 0) {
//     return (
//       <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center px-4">
//         <style>{`
//           @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;800&display=swap');
//           . { font-family: 'Playfair Display', serif; }
//         `}</style>
//         <div className="text-center max-w-md">
//           <div className="w-32 h-32 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-6">
//             <Heart className="w-16 h-16 text-amber-600" />
//           </div>
//           <h2 className=" text-4xl font-bold text-gray-900 mb-3">Your wishlist is empty</h2>
//           <p className="text-gray-600 mb-8 text-lg">Save your favorite products and shop them later!</p>
//           <Link
//             to="/"
//             className="inline-flex items-center gap-3 bg-gradient-to-r from-amber-500 to-yellow-600
//                      text-white px-10 py-4 rounded-2xl font-bold text-lg shadow-xl
//                      hover:shadow-2xl transition-all transform hover:scale-105"
//           >
//             <Sparkles className="w-5 h-5" />
//             Continue Shopping
//           </Link>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 py-12">
//       {/* Custom Fonts */}
//       <style>{`
//         @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@600;700;800&display=swap');
//         . { font-family: 'Playfair Display', serif; }
//       `}</style>

//       <div className="container mx-auto px-4">
//         {/* Header */}
//         <div className="mb-10">
//           <div className="flex items-center justify-between flex-wrap gap-4">
//             <div>
//               <h1 className=" text-5xl font-bold text-gray-900 mb-2">
//                 My <span className="text-amber-600">Wishlist</span>
//               </h1>
//               <div className="w-32 h-1.5 bg-gradient-to-r from-amber-500 to-yellow-600 rounded-full"></div>
//             </div>
//             <div className="flex items-center gap-3">
//               <span className="text-gray-600 font-semibold text-lg">
//                 {wishlist.length} {wishlist.length === 1 ? 'item' : 'items'}
//               </span>
//             </div>
//           </div>
//         </div>

//         {/* Wishlist Grid */}
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
//           {wishlist.map((product) => {
//             const productImage = product.images?.[0] || product.image || 'https://via.placeholder.com/400';
//             const discount = product.originalPrice
//               ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
//               : 0;

//             return (
//               <div
//                 key={product.product_id}
//                 className="bg-white rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-300
//                          overflow-hidden border-2 border-gray-100 hover:border-amber-200 group"
//               >
//                 {/* Image Section */}
//                 <div className="relative">
//                   <Link to={`/product/${product.product_id}`}>
//                     <div className="h-64 bg-gradient-to-br from-gray-50 to-gray-100 overflow-hidden">
//                       <img
//                         src={productImage}
//                         alt={product.name}
//                         className="w-full h-full object-contain p-4 group-hover:scale-110 transition-transform duration-500"
//                         onError={(e) => {
//                           e.target.src = 'https://via.placeholder.com/400?text=Product';
//                         }}
//                       />
//                     </div>
//                   </Link>

//                   {/* Discount Badge */}
//                   {discount > 0 && (
//                     <div className="absolute top-4 left-4 bg-gradient-to-r from-red-500 to-red-600
//                                  text-white px-3 py-1.5 rounded-xl text-sm font-bold shadow-lg">
//                       {discount}% OFF
//                     </div>
//                   )}

//                   {/* Remove Button */}
//                   <button
//                     onClick={() => removeFromWishlist(product.product_id)}
//                     className="absolute top-4 right-4 p-3 bg-white rounded-full shadow-lg
//                              hover:bg-red-50 transition-all group/btn border-2 border-gray-100
//                              hover:border-red-200 hover:scale-110"
//                   >
//                     <Heart className="w-5 h-5 text-red-500 fill-current" />
//                   </button>
//                 </div>

//                 {/* Content Section */}
//                 <div className="p-6">
//                   <Link to={`/product/${product.product_id}`}>
//                     <h3 className="font-bold text-gray-900 mb-3 line-clamp-2 text-lg
//                                  group-hover:text-amber-600 transition-colors">
//                       {product.name}
//                     </h3>
//                   </Link>

//                   <p className="text-sm text-gray-500 mb-4 font-medium">{product.category}</p>

//                   {/* Price */}
//                   <div className="flex items-baseline gap-2 mb-6">
//                     <span className="text-2xl font-bold text-gray-900">
//                       ₹{product.price.toLocaleString()}
//                     </span>
//                     {product.originalPrice && (
//                       <span className="text-sm text-gray-400 line-through">
//                         ₹{product.originalPrice.toLocaleString()}
//                       </span>
//                     )}
//                   </div>

//                   {/* Buttons */}
//                   <div className="space-y-3">
//                     <button
//                       onClick={() => moveToCart(product)}
//                       className="w-full bg-gradient-to-r from-amber-500 to-yellow-600
//                                hover:from-amber-600 hover:to-yellow-700 text-white py-3 rounded-xl
//                                font-bold shadow-md hover:shadow-lg transition-all transform hover:scale-105
//                                flex items-center justify-center gap-2"
//                     >
//                       <ShoppingCart className="w-5 h-5" />
//                       Add to Cart
//                     </button>

//                     <button
//                       onClick={() => removeFromWishlist(product.product_id)}
//                       className="w-full border-2 border-red-500 text-red-600 py-3 rounded-xl
//                                font-semibold hover:bg-red-50 transition-all
//                                flex items-center justify-center gap-2"
//                     >
//                       <Trash2 className="w-4 h-4" />
//                       Remove
//                     </button>
//                   </div>
//                 </div>
//               </div>
//             );
//           })}
//         </div>

//         {/* Continue Shopping */}
//         <div className="mt-12 text-center">
//           <Link
//             to="/"
//             className="inline-flex items-center gap-2 text-amber-600 hover:text-amber-700
//                      font-bold text-lg hover:gap-3 transition-all"
//           >
//             ← Continue Shopping
//           </Link>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default WishlistPage;

//===========
//New code---
//===========
import React from "react";
import { Link } from "react-router-dom";
import { Heart, ShoppingCart, Trash2, Sparkles } from "lucide-react";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";

const WishlistPage = () => {
  const { addToCart } = useCart();
  const { wishlist, removeFromWishlist } = useWishlist();

  const moveToCart = (product) => {
    addToCart(product);
    removeFromWishlist(product.productId);
  };

  /* ---------- EMPTY STATE ---------- */
  if (wishlist.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center px-4">
        <div className="text-center max-w-md">
          <div className="w-32 h-32 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <Heart className="w-16 h-16 text-amber-600" />
          </div>
          <h2 className="text-4xl font-bold text-gray-900 mb-3">
            Your wishlist is empty
          </h2>
          <p className="text-gray-600 mb-8 text-lg">
            Save your favorite products and shop them later!
          </p>
          <Link
            to="/"
            className="inline-flex items-center gap-3 bg-gradient-to-r from-amber-500 to-yellow-600 
                       text-white px-10 py-4 rounded-2xl font-bold text-lg shadow-xl 
                       hover:shadow-2xl transition-all transform hover:scale-105"
          >
            <Sparkles className="w-5 h-5" />
            Continue Shopping
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 py-12">
      <div className="container mx-auto px-4">
        {/* ---------- HEADER ---------- */}
        <div className="mb-10">
          <h1 className="text-5xl font-bold text-gray-900 mb-2">
            My <span className="text-amber-600">Wishlist</span>
          </h1>
          <div className="w-32 h-1.5 bg-gradient-to-r from-amber-500 to-yellow-600 rounded-full"></div>
        </div>

        {/* ---------- WISHLIST GRID ---------- */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {wishlist.map((product) => {
            const productImage =
              product.productImgUrl?.[0] ||
              product.productImgUrl ||
              "https://via.placeholder.com/400?text=Product+Image";

            const discount = product.price
              ? Math.round(
                  ((product.price - product.discountPrice) / product.price) *
                    100,
                )
              : 0;

            return (
              <div
                key={product.product_id}
                className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 
                           overflow-hidden border border-gray-100 hover:border-amber-200 group"
              >
                {/* ---------- IMAGE (FIXED SIZE) ---------- */}
                <Link to={`/product/${product.product_id}`}>
                  <div className="relative h-56 bg-white overflow-hidden flex items-center justify-center">
                    <img
                      src={productImage}
                      alt={product.name}
                      className="w-full h-full object-cover transition-transform duration-500 
                                 group-hover:scale-110"
                      onError={(e) => {
                        e.target.src =
                          "https://via.placeholder.com/400?text=Product+Image";
                      }}
                    />
                  </div>
                </Link>

                {/* ---------- DISCOUNT ---------- */}
                {discount > 0 && (
                  <div
                    className="absolute top-3 left-3 bg-red-500 text-white 
                                  text-xs font-bold px-3 py-1 rounded-full"
                  >
                    {discount}% OFF
                  </div>
                )}

                {/* ---------- REMOVE BUTTON ---------- */}
                <button
                  onClick={() => removeFromWishlist(product.productId)}
                  className="absolute top-3 right-3 bg-white p-2 rounded-full shadow 
                             hover:bg-red-50 transition"
                >
                  <Heart className="w-5 h-5 text-red-500 fill-current" />
                </button>

                {/* ---------- CONTENT ---------- */}
                <div className="p-5">
                  <Link to={`/product/${product.productId}`}>
                    <h3
                      className="text-sm font-semibold text-gray-800 mb-3 line-clamp-2 h-10 
                                   hover:text-amber-600 transition-colors"
                    >
                      {product.name}
                    </h3>
                  </Link>

                  <div className="flex items-baseline gap-2 mb-4">
                    <span className="text-xl font-bold text-gray-900">
                      ₹{product.price.toLocaleString()}
                    </span>
                    {product.price && (
                      <span className="text-sm text-gray-400 line-through">
                        ₹{product.price.toLocaleString()}
                      </span>
                    )}
                  </div>

                  {/* ---------- BUTTONS ---------- */}
                  <div className="space-y-3">
                    <button
                      onClick={() => moveToCart(product)}
                      className="w-full bg-gradient-to-r from-amber-500 to-yellow-600 
                                 hover:from-amber-600 hover:to-yellow-700 text-white 
                                 py-3 rounded-xl font-semibold shadow-md 
                                 hover:shadow-lg transition-all transform hover:scale-105
                                 flex items-center justify-center gap-2"
                    >
                      <ShoppingCart className="w-4 h-4" />
                      Add to Cart
                    </button>

                    <button
                      onClick={() => removeFromWishlist(product.productId)}
                      className="w-full border border-red-500 text-red-600 
                                 py-3 rounded-xl font-semibold hover:bg-red-50 transition
                                 flex items-center justify-center gap-2"
                    >
                      <Trash2 className="w-4 h-4" />
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* ---------- CONTINUE SHOPPING ---------- */}
        <div className="mt-12 text-center">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-amber-600 
                       hover:text-amber-700 font-bold text-lg transition"
          >
            ← Continue Shopping
          </Link>
        </div>
      </div>
    </div>
  );
};

export default WishlistPage;
