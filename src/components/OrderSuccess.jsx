import React from "react";
import InvoiceModal from "./InvoiceModel";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function OrderSuccess() {
  const [animate, setAnimate] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    // trigger animation after mount

    setTimeout(() => setAnimate(true), 100);
  }, []);
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <div
        className={`max-w-lg w-full bg-white rounded-2xl shadow-xl p-8 text-center
        transform transition-all duration-700
        ${animate ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"}`}
      >
        {/* Animated Icon */}
        <div className="mb-6 flex justify-center">
          <div
            className={`flex items-center justify-center rounded-full border-2 border-purple-500
            text-purple-500 h-16 w-16
            transition-all duration-700
            ${animate ? "scale-100 opacity-100" : "scale-50 opacity-0"}
            animate-pulse`}
          >
            <svg
              className="h-8 w-8"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M20 6 9 17l-5-5" />
            </svg>
          </div>
        </div>

        {/* Text */}
        <h1 className="text-2xl font-semibold text-gray-800 mb-2">
          Payment Successful 🎉
        </h1>
        <p className="text-sm text-gray-500 mb-6">
          Your payment has been completed successfully. We’re processing your
          order now.
        </p>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row justify-center gap-3">
          <button
            onClick={() => navigate("/orders")}
            className="px-5 py-3 rounded-xl bg-purple-500 text-white text-sm font-medium
            hover:bg-purple-600 transition"
          >
            View Order
          </button>

          <button
            onClick={() => navigate("/")}
            className="px-5 py-3 rounded-xl border border-gray-200 bg-white text-gray-800 text-sm font-medium
            hover:bg-gray-50 transition inline-flex items-center justify-center gap-1"
          >
            Continue Shopping
            <svg
              className="h-4 w-4"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="m9 18 6-6-6-6" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}
