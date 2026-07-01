import React from "react";
import { Link } from "react-router-dom";
import { ShoppingCart, Heart } from "lucide-react";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";
import { useDispatch } from "react-redux";

const ProductCard = ({ product }) => {
  const dispatch = useDispatch();

  const { addToCart } = useCart();
  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist();

  const inWishlist = isInWishlist(product.productId);

  // Discount calculation
  const discount = product.originalPrice
    ? Math.round(
      ((product.originalPrice - product.price) / product.originalPrice) * 100,
    )
    : product.discount || 0;

  // Image selection logic (handle both arrays and single strings)
  const productImage = Array.isArray(product.productImgUrl)
    ? product.productImgUrl[0]
    : product.productImgUrl;

  const handleAddToCart = (e) => {
    e.preventDefault();
    addToCart(product);
  };

  const handleWishlistToggle = (e) => {
    e.preventDefault();
    inWishlist ? removeFromWishlist(product.productId) : addToWishlist(product);
  };

  return (
    <Link
      to={`/product/${product.productId}`}
      style={{ backgroundColor: "#ffffff", borderColor: "#FFF2B3" }}
      className="rounded-2xl overflow-hidden shadow-sm hover:shadow-2xl
                 transition-all duration-300 group border
                 hover:border-[#FFD700] relative"
    >
      {/* -------- DISCOUNT BADGE -------- */}
      {discount > 0 && (
        <div
          style={{ backgroundColor: "#FFD700", color: "#000000" }}
          className="absolute top-3 right-3 text-xs font-bold px-3 py-1.5 rounded-full z-10 shadow-lg"
        >
          {discount} % OFF
        </div>
      )}

      {/* -------- WISHLIST BUTTON -------- */}
      <button
        onClick={handleWishlistToggle}
        style={
          inWishlist
            ? { backgroundColor: "#FFD700", color: "#000000" }
            : { backgroundColor: "#ffffff", color: "#111111" }
        }
        className={`absolute top-3 left-3 z-10 p-2.5 rounded-full shadow-lg
                    transition-all duration-300 transform hover:scale-110 border border-[#FFD700]/40`}
      >
        <Heart className={`w-5 h-5 ${inWishlist ? "fill-current" : ""}`} />
      </button>

      {/* -------- IMAGE (FIXED SIZE) -------- */}
      <div
        style={{ backgroundColor: "#FFFDF0", borderBottomColor: "#FFF2B3" }}
        className="relative h-56 overflow-hidden flex items-center justify-center border-b"
      >
        {!productImage ? (
          <div style={{ color: "#555555" }} className="flex flex-col items-center gap-2">
            <span className="text-xs">No Image Available</span>
          </div>
        ) : (
          <img
            src={productImage}
            alt={product.name || "Product"}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            onError={(e) => {
              e.target.onerror = null;
              e.target.src = "https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=800";
            }}
          />
        )}
      </div>

      {/* -------- PRODUCT INFO -------- */}
      <div className="p-5">
        <h3
          style={{ color: "#000000" }}
          className="text-sm font-semibold mb-3 line-clamp-2 h-10
             group-hover:text-[#FFD700] transition-colors"
        >
          {product.name}
        </h3>

        <div className="flex items-baseline gap-2 mb-3">
          <span style={{ color: "#000000" }} className="text-xl font-bold">
            ₹{product.price?.toLocaleString()}
          </span>
          {product.discountPrice && (
            <span style={{ color: "#888888" }} className="text-sm line-through">
              ₹{product.discountPrice.toLocaleString()}
            </span>
          )}
        </div>

        {product.discountPrice > 0 && (
          <p
            style={{ color: "#000000", backgroundColor: "#FFD700" }}
            className="text-xs font-semibold mb-4 px-2 py-1 rounded-lg inline-block"
          >
            Save ₹{(product.originalPrice - product.price).toLocaleString()}
          </p>
        )}

        {/* -------- ADD TO CART -------- */}
        <button
          onClick={handleAddToCart}
          style={{ backgroundColor: "#FFD700", color: "#111111" }}
          className="w-full hover:bg-white hover:text-[#111111] border border-[#FFD700]
                     py-3 rounded-xl font-semibold text-sm flex items-center
                     justify-center gap-2 transition-all duration-300
                     shadow-md hover:shadow-lg transform hover:scale-105"
        >
          <ShoppingCart className="w-4 h-4" />
          Add to Cart
        </button>
      </div>
    </Link>
  );
};

export default ProductCard;
