import React from "react";
import { Link } from "react-router-dom";
import {
  Trash2,
  Plus,
  Minus,
  ArrowRight,
  ShoppingBag,
  Sparkles,
  Lock,
  Heart,
} from "lucide-react";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";

const CartPage = () => {
  const { cartItems, removeFromCart, updateQuantity, getCartTotal, clearCart } =
    useCart();
  const { addToWishlist, isInWishlist } = useWishlist();

  //console.log("cartItems : ", cartItems);

  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center">
        <div className="text-center">
          <div className="w-32 h-32 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <ShoppingBag className="w-16 h-16 text-amber-600" />
          </div>
          <h2 className=" text-4xl font-bold text-gray-900 mb-3">
            Your cart is empty
          </h2>
          <p className="text-gray-600 mb-8 text-lg">
            Add some amazing products to get started!
          </p>
          <Link
            to="/"
            className="inline-flex items-center gap-3 bg-gradient-to-r from-amber-500 to-yellow-600 
                     text-white px-10 py-4 rounded-2xl font-bold text-lg shadow-xl 
                     hover:shadow-2xl transition-all duration-300 transform hover:scale-105"
          >
            <ShoppingBag className="w-5 h-5" />
            Continue Shopping
          </Link>
        </div>
      </div>
    );
  }

  // Move to wishlist handler
  const moveToWishlist = (item) => {
    addToWishlist(item);
    removeFromCart(item.productId);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 py-12">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="mb-10">
          <h1 className=" text-5xl font-bold text-gray-900 mb-2">
            Shopping Cart
          </h1>
          <div className="w-32 h-1.5 bg-gradient-to-r from-amber-500 to-yellow-600 rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            <div className="bg-white rounded-3xl shadow-lg border border-gray-100 overflow-hidden">
              {/* Header */}
              <div
                className="border-b border-gray-200 px-8 py-6 bg-gradient-to-r from-amber-50 to-yellow-50 
                            flex justify-between items-center"
              >
                <h2 className="font-bold text-gray-900 text-xl">
                  {cartItems.length} Item{cartItems.length > 1 ? "s" : ""} in
                  Cart
                </h2>
                <button
                  onClick={clearCart}
                  className="text-sm text-red-600 hover:text-red-700 font-semibold 
                           px-4 py-2 hover:bg-red-50 rounded-xl transition-all"
                >
                  Clear Cart
                </button>
              </div>

              {/* Items */}
              <div className="divide-y divide-gray-200">
                {cartItems.map((item) => {
                  // Get image from images array or fallback
                  const itemImage =
                    item.productImgUrl?.[0] ||
                    item.productImgUrl ||
                    "https://via.placeholder.com/150";

                  return (
                    <div
                      key={item.productId}
                      className="p-6 hover:bg-amber-50/30 transition-colors"
                    >
                      <div className="flex gap-6">
                        {/* Product Image */}
                        <Link
                          to={`/product/${item.productId}`}
                          className="flex-shrink-0 group"
                        >
                          <div
                            className="w-32 h-32 bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl 
                                        overflow-hidden border-2 border-amber-100 group-hover:border-amber-300 
                                        transition-all duration-300 group-hover:scale-105"
                          >
                            <img
                              src={itemImage}
                              alt={item.name}
                              className="w-full h-full object-contain p-3"
                              onError={(e) => {
                                e.target.src =
                                  "https://via.placeholder.com/150?text=Product";
                              }}
                            />
                          </div>
                        </Link>

                        {/* Product Details */}
                        <div className="flex-1 min-w-0">
                          <Link
                            to={`/product/${item.productId}`}
                            className="group"
                          >
                            <h3
                              className="font-bold text-gray-900 group-hover:text-amber-600 
                                         transition-colors text-lg mb-1 line-clamp-2"
                            >
                              {item.name}
                            </h3>
                          </Link>
                          <p className="text-sm text-gray-500 mb-4 font-medium">
                            {item.category.categoryName}
                          </p>

                          {/* Price */}
                          <div className="mb-4">
                            <span className="text-2xl font-bold text-gray-900">
                              ₹{item.price?.toLocaleString()}
                            </span>
                            {item.discountPrice && (
                              <span className="text-sm text-gray-400 line-through ml-3">
                                ₹{item.discountPrice.toLocaleString()}
                              </span>
                            )}
                          </div>

                          {/* Quantity Controls */}
                          <div className="flex items-center gap-4 flex-wrap">
                            <div className="flex items-center gap-2 bg-gray-100 rounded-xl p-1">
                              <button
                                onClick={() =>
                                  updateQuantity(
                                    item.productId,
                                    item.quantity - 1,
                                  )
                                }
                                className="w-10 h-10 rounded-lg bg-white hover:bg-amber-500 hover:text-white 
                                         transition-all duration-300 font-bold flex items-center justify-center"
                              >
                                <Minus className="w-4 h-4" />
                              </button>
                              <span className="px-4 font-bold text-lg min-w-[3rem] text-center">
                                {item.quantity}
                              </span>
                              <button
                                onClick={() =>
                                  updateQuantity(
                                    item.productId,
                                    item.quantity + 1,
                                  )
                                }
                                className="w-10 h-10 rounded-lg bg-white hover:bg-amber-500 hover:text-white 
                                         transition-all duration-300 font-bold flex items-center justify-center"
                              >
                                <Plus className="w-4 h-4" />
                              </button>
                            </div>

                            {/* Move to Wishlist Button */}
                            {!isInWishlist(item.productId) && (
                              <button
                                onClick={() => moveToWishlist(item)}
                                className="text-amber-600 hover:text-amber-700 flex items-center gap-2 
                                         px-4 py-2 hover:bg-amber-50 rounded-xl transition-all font-semibold
                                         border border-amber-200 hover:border-amber-300"
                              >
                                <Heart className="w-4 h-4" />
                                Move to Wishlist
                              </button>
                            )}

                            <button
                              onClick={() => removeFromCart(item.productId)}
                              className="text-red-600 hover:text-red-700 flex items-center gap-2 
                                       px-4 py-2 hover:bg-red-50 rounded-xl transition-all font-semibold"
                            >
                              <Trash2 className="w-4 h-4" />
                              Remove
                            </button>
                          </div>

                          {/* Subtotal */}
                          <div className="mt-4 pt-4 border-t border-gray-200">
                            <span className="text-sm text-gray-600 font-medium">
                              Item Subtotal:{" "}
                            </span>
                            <span className="font-bold text-amber-600 text-xl ml-2">
                              ₹{(item.price * item.quantity).toLocaleString()}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Continue Shopping Link */}
            <Link
              to="/"
              className="inline-flex items-center gap-2 text-amber-600 hover:text-amber-700 
                       font-bold text-lg hover:gap-3 transition-all"
            >
              ← Continue Shopping
            </Link>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-3xl shadow-xl p-8 sticky top-24 border-2 border-amber-100">
              {/* Header with Icon */}
              <div className="flex items-center gap-3 mb-8 pb-6 border-b border-gray-200">
                <div
                  className="w-12 h-12 bg-gradient-to-r from-amber-500 to-yellow-600 rounded-xl 
                              flex items-center justify-center"
                >
                  <Sparkles className="w-6 h-6 text-white" />
                </div>
                <h2 className=" text-2xl font-bold text-gray-900">
                  Order Summary
                </h2>
              </div>

              {/* Price Breakdown */}
              <div className="space-y-4 mb-8">
                <div className="flex justify-between text-base">
                  <span className="text-gray-600 font-medium">Subtotal</span>
                  <span className="font-bold text-gray-900">
                    ₹{getCartTotal().toLocaleString()}
                  </span>
                </div>
                <div className="flex justify-between text-base">
                  <span className="text-gray-600 font-medium">Shipping</span>
                  <span className="font-bold text-green-600">FREE</span>
                </div>
                <div className="flex justify-between text-base">
                  <span className="text-gray-600 font-medium">Tax</span>
                  <span className="font-bold text-gray-900">₹0</span>
                </div>

                {/* Total */}
                <div className="border-t-2 border-gray-200 pt-4 mt-4">
                  <div className="flex justify-between items-center">
                    <span className=" text-xl font-bold text-gray-900">
                      Total
                    </span>
                    <span className=" text-3xl font-bold text-amber-600">
                      ₹{getCartTotal().toLocaleString()}
                    </span>
                  </div>
                </div>
              </div>

              {/* Checkout Button */}
              <Link
                to="/checkout"
                className="w-full bg-gradient-to-r from-amber-500 to-yellow-600 text-white 
                               py-5 rounded-2xl font-bold text-lg shadow-xl hover:shadow-2xl
                               transition-all duration-300 flex items-center justify-center gap-3 mb-4
                               transform hover:scale-105"
              >
                Proceed to Checkout
                <ArrowRight className="w-6 h-6" />
              </Link>

              {/* Secure Badge */}
              <div className="flex items-center justify-center gap-2 text-gray-600 mb-6">
                <Lock className="w-4 h-4" />
                <span className="text-sm font-semibold">Secure Checkout</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartPage;
