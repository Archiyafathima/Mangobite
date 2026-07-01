import React, { useState } from "react";
import { Link } from "react-router-dom";
import { LoadingOutlined, PythonOutlined } from "@ant-design/icons";
import { Flex, Spin } from "antd";
import {
  ArrowLeft,
  Lock,
  CreditCard,
  Smartphone,
  Banknote,
  ShieldCheck,
  Truck,
} from "lucide-react";
import { useCart } from "../context/CartContext";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

import { useDispatch } from "react-redux";
import {
  createOrder,
  OrderCreateSuccess,
  OrderCreateFailure,
  createPaymentStart,
} from "../Redux/user/PaymentSlice";
import { productAPI } from "../services/api";

//import { connectPaymentSocket } from "../components/WebSocketConection.jsx";

const CheckoutPage = () => {
  const { cartItems, getCartTotal } = useCart();

  console.log(cartItems);
  const { currentuser } = useSelector((state) => state.user);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const RAZORPAY_KEY_ID = "rzp_test_RnaclgsfMEnegr";
  const dispatch = useDispatch();
  const [paymentMethod, setPaymentMethod] = useState("upi");

  // console.log(currentuser);
  const total_Amount = Math.round(getCartTotal() * 1.18);

  // console.log(total_Amount);
  const [formData, setFormData] = useState({
    email: "",
    firstName: "",
    lastName: "",
    address: "",
    city: "",
    state: "",
    pincode: "",
    phone: "",
    paymentMethod: "",
    saveInfo: false,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    console.log(value);
    setPaymentMethod(value);
    setFormData((prev) => ({
      ...prev,
      paymentMethod: value,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    console.log(" i am trying to clicking ...");
    dispatch(createOrder());
    try {
      console.log(total_Amount);
      const res = await fetch(`/api/payments/create-order/${total_Amount}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          paymentAmount: total_Amount,
          cartItems: cartItems.map((item) => ({
            productId: item.productId,
            productName: item.name,
            price: item.price,
            imageUrl: item.productImgUrl[0],
            quantity: item.quantity,
          })),
        }),
        credentials: "include",
      });
      const data = await res.json();
      if (data.success == false) {
        console.log(data.errMessage);
        setLoading(false);
        dispatch(OrderCreateFailure());
        return;
      }
      console.log(data);
      setLoading(false);
      dispatch(OrderCreateSuccess(data));

      // if(paymentMethod ===)

      //connectPaymentSocket(data.body.orderId, navigate);
      openRazorpay(data.body);
    } catch (err) {
      dispatch(OrderCreateFailure(err.message));
      setLoading(false);
      console.log(err.message);
    }
  };

  const openRazorpay = (orderData) => {
    dispatch(createPaymentStart());
    const options = {
      key: RAZORPAY_KEY_ID,
      amount: orderData.amount,
      currency: orderData.currency,
      order_id: orderData.orderId,

      name: "Home Mart",
      description: "Order Payment",

      method: {
        upi: true,
      },
      handler: function (response) {
        navigate("/payment-pending", {
          state: { orderId: response.razorpay_order_id },
        });
      },
      modal: {
        ondismiss: () => {
          navigate("/payment-pending", {
            state: { orderId },
          });
        },
      },

      // handler: function (response) {
      //   verifyPayment(response);
      // },

      prefill: {
        contact: currentuser.phoneNumber,
      },

      theme: {
        color: "#f59e0b",
      },
    };

    const rzp = new window.Razorpay(options);
    rzp.open();
  };

  // const handleShowOTP = async (e) => {
  //   if()
  // };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 py-12">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="mb-8">
          <Link
            to="/cart"
            className="inline-flex items-center gap-2 text-amber-600 hover:text-amber-700 font-bold text-lg mb-6"
          >
            <ArrowLeft className="w-5 h-5" />
            Back to Cart
          </Link>
          <h1 className="text-5xl font-bold text-gray-900 mb-2">Checkout</h1>
          <div className="w-24 h-1.5 bg-gradient-to-r from-amber-500 to-yellow-600 rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Forms */}
          <div className="lg:col-span-2 space-y-8">
            {/* Contact Information */}
            <div className="bg-white rounded-3xl shadow-lg border border-gray-100 overflow-hidden">
              <div className="border-b border-gray-200 px-8 py-6 bg-gradient-to-r from-amber-50 to-yellow-50">
                <h2 className="font-bold text-gray-900 text-xl flex items-center gap-3">
                  <Lock className="w-5 h-5" />
                  Contact Information
                </h2>
              </div>
              <div className="p-8">
                <div className="mb-6">
                  <label className="block text-sm font-bold text-gray-900 mb-3">
                    Email Address
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={currentuser.email}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border-2 border-amber-200 rounded-xl 
                             focus:outline-none focus:border-amber-500 transition-colors
                             font-medium"
                    placeholder="you@example.com"
                    required
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-bold text-gray-900 mb-3">
                      First Name
                    </label>
                    <input
                      type="text"
                      name="firstName"
                      value={currentuser.username}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border-2 border-amber-200 rounded-xl 
                               focus:outline-none focus:border-amber-500 transition-colors
                               font-medium"
                      placeholder="John"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-gray-900 mb-3">
                      Last Name
                    </label>
                    <input
                      type="text"
                      name="lastName"
                      value={formData.lastName}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border-2 border-amber-200 rounded-xl 
                               focus:outline-none focus:border-amber-500 transition-colors
                               font-medium"
                      placeholder="Doe"
                      required
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Shipping Address */}
            <div className="bg-white rounded-3xl shadow-lg border border-gray-100 overflow-hidden">
              <div className="border-b border-gray-200 px-8 py-6 bg-gradient-to-r from-amber-50 to-yellow-50">
                <h2 className="font-bold text-gray-900 text-xl flex items-center gap-3">
                  <Truck className="w-5 h-5" />
                  Shipping Address
                </h2>
              </div>
              <div className="p-8 space-y-6">
                <div>
                  <label className="block text-sm font-bold text-gray-900 mb-3">
                    Full Address
                  </label>
                  <textarea
                    name="address"
                    value={currentuser.Address}
                    onChange={handleChange}
                    rows="3"
                    className="w-full px-4 py-3 border-2 border-amber-200 rounded-xl 
                             focus:outline-none focus:border-amber-500 transition-colors
                             font-medium resize-none"
                    placeholder="Street address, apartment, suite, etc."
                    required
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div>
                    <label className="block text-sm font-bold text-gray-900 mb-3">
                      City
                    </label>
                    <input
                      type="text"
                      name="city"
                      value={currentuser.City}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border-2 border-amber-200 rounded-xl 
                               focus:outline-none focus:border-amber-500 transition-colors
                               font-medium"
                      placeholder="Mumbai"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-gray-900 mb-3">
                      State
                    </label>
                    <input
                      type="text"
                      name="state"
                      value={currentuser.State}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border-2 border-amber-200 rounded-xl 
                               focus:outline-none focus:border-amber-500 transition-colors
                               font-medium"
                      placeholder="Maharashtra"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-gray-900 mb-3">
                      State
                    </label>
                    <input
                      type="text"
                      name="state"
                      value={currentuser.Country}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border-2 border-amber-200 rounded-xl 
                               focus:outline-none focus:border-amber-500 transition-colors
                               font-medium"
                      placeholder="Maharashtra"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-gray-900 mb-3">
                      PIN Code
                    </label>
                    <input
                      type="text"
                      name="pincode"
                      value={currentuser.pincode}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border-2 border-amber-200 rounded-xl 
                               focus:outline-none focus:border-amber-500 transition-colors
                               font-medium"
                      placeholder="400001"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-bold text-gray-900 mb-3">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={currentuser.phoneNumber}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border-2 border-amber-200 rounded-xl 
                               focus:outline-none focus:border-amber-500 transition-colors
                               font-medium"
                      placeholder="+91 90XXXXXXXX"
                      required
                    />
                  </div>
                </div>

                {/* <div>
                  <label className="block text-sm font-bold text-gray-900 mb-3">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={currentuser.phoneNumber}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border-2 border-amber-200 rounded-xl 
                             focus:outline-none focus:border-amber-500 transition-colors
                             font-medium"
                    placeholder="+91 9876543210"
                    required
                  />
                </div> */}

                <div className="flex items-center gap-3">
                  <input
                    type="checkbox"
                    id="saveInfo"
                    name="saveInfo"
                    checked={formData.saveInfo}
                    onChange={handleChange}
                    className="w-5 h-5 rounded border-amber-300 text-amber-600 
                             focus:ring-amber-500 focus:ring-2"
                  />
                  <label
                    htmlFor="saveInfo"
                    className="text-sm font-medium text-gray-700"
                  >
                    Save this information for next time
                  </label>
                </div>
              </div>
            </div>

            {/* Payment Method */}
            <div className="bg-white rounded-3xl shadow-lg border border-gray-100 overflow-hidden">
              <div className="border-b border-gray-200 px-8 py-6 bg-gradient-to-r from-amber-50 to-yellow-50">
                <h2 className="font-bold text-gray-900 text-xl flex items-center gap-3">
                  <CreditCard className="w-5 h-5" />
                  Payment Method
                </h2>
              </div>
              <div className="p-8">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
                  {[
                    {
                      id: "upi",
                      label: "UPI",
                      icon: Smartphone,
                      color: "from-blue-500 to-blue-600",
                    },
                    {
                      id: "card",
                      label: "Credit/Debit Card",
                      icon: CreditCard,
                      color: "from-purple-500 to-purple-600",
                    },
                    // {
                    //   id: "cod",
                    //   label: "Cash on Delivery",
                    //   icon: Banknote,
                    //   color: "from-red-500 to-red-600",
                    // },
                  ].map((method) => (
                    <div key={method.id} className="relative">
                      <input
                        type="radio"
                        id={method.id}
                        name="paymentMethod"
                        value={method.id}
                        checked={formData.paymentMethod === method.id}
                        onChange={handleChange}
                        className="sr-only"
                      />
                      <label
                        htmlFor={method.id}
                        className={`flex items-center gap-4 p-4 rounded-2xl border-2 cursor-pointer
                                 transition-all duration-300 ${
                                   formData.paymentMethod === method.id
                                     ? "border-amber-500 bg-amber-50"
                                     : "border-gray-200 hover:border-amber-300"
                                 }`}
                      >
                        <div
                          className={`w-12 h-12 rounded-xl bg-gradient-to-r ${method.color} 
                                      flex items-center justify-center`}
                        >
                          <method.icon className="w-6 h-6 text-white" />
                        </div>
                        <span className="font-bold text-gray-900">
                          {method.label}
                        </span>
                      </label>
                    </div>
                  ))}
                </div>
                {/* UPI ID Input */}
                {formData.paymentMethod === "upi" && (
                  <div className="mb-6">
                    {/* <label className="block text-sm font-bold text-gray-900 mb-3">
                      UPI ID
                    </label>
                    <input
                      type="text"
                      className="w-full px-4 py-3 border-2 border-amber-200 rounded-xl 
                               focus:outline-none focus:border-amber-500 transition-colors
                               font-medium"
                      placeholder="username@upi"
                    /> */}
                  </div>
                )}
                {/* {formData.paymentMethod === "card" && (
                  <div className="space-y-6">
                    <div>
                      <label className="block text-sm font-bold text-gray-900 mb-3">
                        Card Number
                      </label>
                      <input
                        type="text"
                        className="w-full px-4 py-3 border-2 border-amber-200 rounded-xl 
                                 focus:outline-none focus:border-amber-500 transition-colors
                                 font-medium"
                        placeholder="1234 5678 9012 3456"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-bold text-gray-900 mb-3">
                          Expiry Date
                        </label>
                        <input
                          type="text"
                          className="w-full px-4 py-3 border-2 border-amber-200 rounded-xl 
                                   focus:outline-none focus:border-amber-500 transition-colors
                                   font-medium"
                          placeholder="MM/YY"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-bold text-gray-900 mb-3">
                          CVV
                        </label>
                        <input
                          type="text"
                          className="w-full px-4 py-3 border-2 border-amber-200 rounded-xl 
                                   focus:outline-none focus:border-amber-500 transition-colors
                                   font-medium"
                          placeholder="123"
                        />
                      </div>
                    </div>
                  </div>
                )} */}
              </div>
            </div>
          </div>

          {/* Right Column - Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-3xl shadow-xl p-8 sticky top-24 border-2 border-amber-100">
              <h2 className="text-2xl font-bold text-gray-900 mb-8 pb-6 border-b border-gray-200">
                Order Summary
              </h2>

              {/* Order Items */}
              <div className="space-y-4 mb-6 max-h-96 overflow-y-auto pr-2">
                {cartItems.map((item) => {
                  const itemImage =
                    item.productImgUrl?.[0] ||
                    item.productImgUrl ||
                    "https://via.placeholder.com/150";
                  return (
                    <div
                      key={item.productId}
                      className="flex gap-4 p-3 hover:bg-amber-50 rounded-xl"
                    >
                      <div
                        className="w-20 h-20 bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl 
                                    overflow-hidden border-2 border-amber-100"
                      >
                        <img
                          src={itemImage}
                          alt={item.name}
                          className="w-full h-full object-contain p-2"
                          onError={(e) => {
                            e.target.src =
                              "https://via.placeholder.com/150?text=Product";
                          }}
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="font-bold text-gray-900 text-sm line-clamp-2 mb-1">
                          {item.name}
                        </h4>
                        <p className="text-xs text-gray-500 mb-2">
                          {item.category.categoryName}
                        </p>
                        <div className="flex justify-between items-center">
                          <span className="text-sm font-bold text-gray-900">
                            Qty: {item.quantity}
                          </span>
                          <span className="font-bold text-amber-600">
                            ₹{(item.price * item.quantity).toLocaleString()}
                          </span>
                        </div>
                      </div>
                    </div>
                  );
                })}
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
                  <span className="font-bold text-gray-900">
                    ₹{(getCartTotal() * 0.18).toLocaleString()}
                  </span>
                </div>

                {/* Total */}
                <div className="border-t-2 border-gray-200 pt-4 mt-4">
                  <div className="flex justify-between items-center">
                    <span className="text-xl font-bold text-gray-900">
                      Total
                    </span>
                    <span className="text-3xl font-bold text-amber-600">
                      ₹{total_Amount}
                    </span>
                  </div>
                </div>
              </div>

              {/* Security Badge */}
              <div
                className="flex items-center justify-center gap-3 mb-6 p-4 bg-gradient-to-r 
                            from-green-50 to-emerald-50 rounded-2xl border border-green-200"
              >
                <ShieldCheck className="w-5 h-5 text-green-600" />
                <span className="text-sm font-bold text-green-700">
                  256-bit SSL Secure Payment
                </span>
              </div>

              {/* Place Order Button */}
              <button
                onClick={handleSubmit}
                className="w-full bg-gradient-to-r from-amber-500 to-yellow-600 text-white 
                         py-5 rounded-2xl font-bold text-lg shadow-xl hover:shadow-2xl
                         transition-all duration-300 transform hover:scale-105 mb-4"
              >
                {loading ? (
                  <Spin
                    indicator={
                      <span className="text-white text-[25px] font-bold">
                        <LoadingOutlined style={{ fontSize: 25 }} spin />
                      </span>
                    }
                  />
                ) : (
                  " Place Order "
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;
