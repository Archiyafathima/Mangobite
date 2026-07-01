import React, { useState } from "react";
import {
  Package,
  Truck,
  CheckCircle,
  Clock,
  XCircle,
  MapPin,
  Calendar,
  Sparkles,
  CreditCard,
} from "lucide-react";
import { Link } from "react-router-dom";

const MyOrdersPage = () => {
  const [selectedFilter, setSelectedFilter] = useState("All");

  const orders = [
    {
      orderId: "ORD-2025-001",
      orderDate: "2025-01-10",
      totalAmount: 89999,
      status: "Delivered",
      items: [
        {
          productId: 1,
          name: "Samsung Galaxy S23 Ultra",
          quantity: 1,
          price: 89999,
          image:
            "https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=200",
        },
      ],
      shipping: {
        shippingId: "SHIP-001",
        address: "123 Main Street, Apartment 4B",
        city: "Mumbai",
        state: "Maharashtra",
        pincode: "400001",
        status: "Delivered",
        shippingDate: "2025-01-12",
        deliveryDate: "2025-01-15",
      },
      payment: {
        paymentId: "PAY-001",
        amount: 89999,
        paymentMethod: "UPI",
        transactionId: "TXN123456789",
        paymentDate: "2025-01-10",
      },
    },
    {
      orderId: "ORD-2025-002",
      orderDate: "2025-01-18",
      totalAmount: 169900,
      status: "Shipped",
      items: [
        {
          productId: 3,
          name: 'MacBook Pro 14" M3',
          quantity: 1,
          price: 169900,
          image:
            "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=200",
        },
      ],
      shipping: {
        shippingId: "SHIP-002",
        address: "456 Park Avenue, Floor 2",
        city: "Delhi",
        state: "Delhi",
        pincode: "110001",
        status: "In Transit",
        shippingDate: "2025-01-19",
        estimatedDelivery: "2025-01-22",
      },
      payment: {
        paymentId: "PAY-002",
        amount: 169900,
        paymentMethod: "Credit Card",
        transactionId: "TXN987654321",
        paymentDate: "2025-01-18",
      },
    },
    {
      orderId: "ORD-2025-003",
      orderDate: "2025-01-19",
      totalAmount: 54999,
      status: "Processing",
      items: [
        {
          productId: 7,
          name: 'Sony 55" 4K Smart TV',
          quantity: 1,
          price: 54999,
          image:
            "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=200",
        },
      ],
      shipping: {
        shippingId: "SHIP-003",
        address: "789 Beach Road, Villa 12",
        city: "Bangalore",
        state: "Karnataka",
        pincode: "560001",
        status: "Pending",
        estimatedShipping: "2025-01-21",
      },
      payment: {
        paymentId: "PAY-003",
        amount: 54999,
        paymentMethod: "Net Banking",
        transactionId: "TXN456789123",
        paymentDate: "2025-01-19",
      },
    },
    {
      orderId: "ORD-2024-099",
      orderDate: "2024-12-20",
      totalAmount: 29999,
      status: "Returned",
      items: [
        {
          productId: 9,
          name: "Sony WH-1000XM5 Headphones",
          quantity: 1,
          price: 29999,
          image:
            "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=200",
        },
      ],
      shipping: {
        shippingId: "SHIP-099",
        address: "321 Garden Lane, House 5",
        city: "Pune",
        state: "Maharashtra",
        pincode: "411001",
        status: "Returned",
        shippingDate: "2024-12-22",
        deliveryDate: "2024-12-25",
        returnDate: "2025-01-05",
      },
      payment: {
        paymentId: "PAY-099",
        amount: 29999,
        paymentMethod: "UPI",
        transactionId: "TXN789123456",
        paymentDate: "2024-12-20",
        refundStatus: "Completed",
        refundDate: "2025-01-08",
      },
    },
  ];

  const filters = ["All", "Delivered", "Shipped", "Processing", "Returned"];

  const getStatusIcon = (status) => {
    switch (status) {
      case "Delivered":
        return <CheckCircle className="w-5 h-5" />;
      case "Shipped":
        return <Truck className="w-5 h-5" />;
      case "Processing":
        return <Clock className="w-5 h-5" />;
      case "Returned":
        return <XCircle className="w-5 h-5" />;
      default:
        return <Package className="w-5 h-5" />;
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "Delivered":
        return "from-green-500 to-emerald-600";
      case "Shipped":
        return "from-blue-500 to-cyan-600";
      case "Processing":
        return "from-yellow-500 to-amber-600";
      case "Returned":
        return "from-red-500 to-pink-600";
      default:
        return "from-gray-500 to-gray-600";
    }
  };

  const getStatusBg = (status) => {
    switch (status) {
      case "Delivered":
        return "bg-green-100 text-green-800 border-green-200";
      case "Shipped":
        return "bg-blue-100 text-blue-800 border-blue-200";
      case "Processing":
        return "bg-yellow-100 text-yellow-800 border-yellow-200";
      case "Returned":
        return "bg-red-100 text-red-800 border-red-200";
      default:
        return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  const filteredOrders =
    selectedFilter === "All"
      ? orders
      : orders.filter((order) => order.status === selectedFilter);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 py-12">
      {/* Custom Fonts */}

      <div className="container mx-auto px-4 max-w-7xl">
        {/* Header */}
        <div className="mb-10">
          <h1 className=" text-5xl font-bold text-gray-900 mb-2">
            My <span className="text-amber-600">Orders</span>
          </h1>
          <div className="w-32 h-1.5 bg-gradient-to-r from-amber-500 to-yellow-600 rounded-full"></div>
        </div>

        {/* Filter Tabs */}
        <div className="bg-white rounded-2xl shadow-lg p-3 mb-8 border border-gray-100">
          <div className="flex flex-wrap gap-3">
            {filters.map((filter) => (
              <button
                key={filter}
                onClick={() => setSelectedFilter(filter)}
                className={`px-6 py-3 rounded-xl font-bold transition-all duration-300 ${
                  selectedFilter === filter
                    ? "bg-gradient-to-r from-amber-500 to-yellow-600 text-white shadow-lg transform scale-105"
                    : "text-gray-700 hover:bg-amber-50 hover:text-amber-600"
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        {/* Orders List */}
        {filteredOrders.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-3xl shadow-lg border border-gray-100">
            <div className="w-32 h-32 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <Package className="w-16 h-16 text-amber-600" />
            </div>
            <h2 className=" text-3xl font-bold text-gray-900 mb-3">
              No orders found
            </h2>
            <p className="text-gray-600 text-lg mb-8">
              No orders match this filter
            </p>
            <Link
              to="/"
              className="inline-flex items-center gap-3 bg-gradient-to-r from-amber-500 to-yellow-600 
                       text-white px-8 py-4 rounded-2xl font-bold text-lg shadow-xl 
                       hover:shadow-2xl transition-all transform hover:scale-105"
            >
              <Sparkles className="w-5 h-5" />
              Start Shopping
            </Link>
          </div>
        ) : (
          <div className="space-y-6">
            {filteredOrders.map((order) => (
              <div
                key={order.orderId}
                className="bg-white rounded-3xl shadow-lg overflow-hidden border-2 border-gray-100 
                         hover:border-amber-200 transition-all duration-300"
              >
                {/* Order Header */}
                <div className="bg-gradient-to-r from-amber-50 to-yellow-50 p-8 border-b-2 border-amber-100">
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                    <div>
                      <p className="text-xs text-gray-500 uppercase tracking-wider font-bold mb-2">
                        Order ID
                      </p>
                      <p className="font-bold text-gray-900 text-lg">
                        {order.orderId}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500 uppercase tracking-wider font-bold mb-2">
                        Order Date
                      </p>
                      <p className="font-semibold text-gray-900 flex items-center gap-2">
                        <Calendar className="w-4 h-4 text-amber-600" />
                        {new Date(order.orderDate).toLocaleDateString("en-IN", {
                          day: "2-digit",
                          month: "short",
                          year: "numeric",
                        })}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500 uppercase tracking-wider font-bold mb-2">
                        Total Amount
                      </p>
                      <p className="font-bold text-2xl text-amber-600">
                        ₹{order.totalAmount.toLocaleString()}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500 uppercase tracking-wider font-bold mb-2">
                        Status
                      </p>
                      <span
                        className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-bold 
                                     border-2 ${getStatusBg(order.status)}`}
                      >
                        {getStatusIcon(order.status)}
                        {order.status}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Order Items */}
                <div className="p-8 border-b-2 border-gray-100">
                  <h3 className="font-bold text-gray-900 mb-6 flex items-center gap-3 text-xl">
                    <div
                      className={`w-10 h-10 rounded-xl bg-gradient-to-r ${getStatusColor(
                        order.status
                      )} 
                                  flex items-center justify-center`}
                    >
                      <Package className="w-5 h-5 text-white" />
                    </div>
                    Items Ordered
                  </h3>
                  {order.items.map((item, index) => (
                    <div
                      key={index}
                      className="flex items-center gap-6 p-4 rounded-2xl hover:bg-amber-50 
                               transition-colors border-2 border-transparent hover:border-amber-200"
                    >
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-24 h-24 object-contain bg-gray-50 rounded-xl border-2 border-gray-100"
                      />
                      <div className="flex-1">
                        <Link
                          to={`/product/${item.productId}`}
                          className="font-bold text-gray-900 hover:text-amber-600 transition text-lg"
                        >
                          {item.name}
                        </Link>
                        <p className="text-sm text-gray-600 mt-2 font-semibold">
                          Quantity: {item.quantity} × ₹
                          {item.price.toLocaleString()}
                        </p>
                      </div>
                      <p className="font-bold text-gray-900 text-xl">
                        ₹{(item.price * item.quantity).toLocaleString()}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Shipping & Payment Details */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 p-8 bg-gradient-to-br from-gray-50 to-white">
                  {/* Shipping */}
                  <div>
                    <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-3 text-lg">
                      <div
                        className="w-10 h-10 rounded-xl bg-gradient-to-r from-blue-500 to-cyan-600 
                                    flex items-center justify-center"
                      >
                        <MapPin className="w-5 h-5 text-white" />
                      </div>
                      Shipping Details
                    </h3>
                    <div className="bg-white p-5 rounded-2xl border-2 border-gray-100">
                      <p className="text-sm font-semibold text-gray-700 mb-3">
                        Delivery Address
                      </p>
                      <p className="text-sm text-gray-600 leading-relaxed">
                        {order.shipping.address}
                        <br />
                        {order.shipping.city}, {order.shipping.state} -{" "}
                        {order.shipping.pincode}
                      </p>
                      <div className="mt-4 pt-4 border-t border-gray-200">
                        <p className="text-sm font-bold text-gray-900 mb-2">
                          Status: {order.shipping.status}
                        </p>
                        {order.shipping.deliveryDate && (
                          <p className="text-sm text-green-600 font-semibold">
                            ✓ Delivered:{" "}
                            {new Date(
                              order.shipping.deliveryDate
                            ).toLocaleDateString("en-IN")}
                          </p>
                        )}
                        {order.shipping.estimatedDelivery && (
                          <p className="text-sm text-blue-600 font-semibold">
                            📦 Expected:{" "}
                            {new Date(
                              order.shipping.estimatedDelivery
                            ).toLocaleDateString("en-IN")}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Payment */}
                  <div>
                    <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-3 text-lg">
                      <div
                        className="w-10 h-10 rounded-xl bg-gradient-to-r from-green-500 to-emerald-600 
                                    flex items-center justify-center"
                      >
                        <CreditCard className="w-5 h-5 text-white" />
                      </div>
                      Payment Details
                    </h3>
                    <div className="bg-white p-5 rounded-2xl border-2 border-gray-100">
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <p className="text-xs text-gray-500 mb-1 font-semibold">
                            Method
                          </p>
                          <p className="font-bold text-gray-900">
                            {order.payment.paymentMethod}
                          </p>
                        </div>
                        <div>
                          <p className="text-xs text-gray-500 mb-1 font-semibold">
                            Amount
                          </p>
                          <p className="font-bold text-green-600">
                            ₹{order.payment.amount.toLocaleString()}
                          </p>
                        </div>
                      </div>
                      <div className="mt-4 pt-4 border-t border-gray-200">
                        <p className="text-xs text-gray-500 mb-1 font-semibold">
                          Transaction ID
                        </p>
                        <p className="font-mono text-xs text-gray-900 bg-gray-50 px-3 py-2 rounded-lg">
                          {order.payment.transactionId}
                        </p>
                      </div>
                      {order.payment.refundStatus && (
                        <div className="mt-4 p-3 bg-red-50 border-2 border-red-200 rounded-xl">
                          <p className="text-sm font-bold text-red-800">
                            Refund: {order.payment.refundStatus}
                          </p>
                          {order.payment.refundDate && (
                            <p className="text-xs text-red-600 mt-1">
                              Refunded on:{" "}
                              {new Date(
                                order.payment.refundDate
                              ).toLocaleDateString("en-IN")}
                            </p>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="p-6 bg-gray-50 border-t-2 border-gray-100 flex flex-wrap gap-4">
                  <Link
                    to={`/order/${order.orderId}`}
                    className="flex-1 min-w-[200px] py-4 text-center border-2 border-amber-500 text-amber-600 
                             rounded-2xl hover:bg-amber-500 hover:text-white transition-all font-bold text-lg
                             transform hover:scale-105 shadow-md hover:shadow-xl"
                  >
                    View Details
                  </Link>
                  {order.status === "Delivered" && (
                    <button
                      className="flex-1 min-w-[200px] py-4 bg-gradient-to-r from-amber-500 to-yellow-600 
                                     text-white rounded-2xl hover:from-amber-600 hover:to-yellow-700 
                                     transition-all font-bold text-lg shadow-lg hover:shadow-xl
                                     transform hover:scale-105"
                    >
                      Buy Again
                    </button>
                  )}
                  {(order.status === "Shipped" ||
                    order.status === "Processing") && (
                    <button
                      className="flex-1 min-w-[200px] py-4 bg-gradient-to-r from-blue-500 to-cyan-600 
                                     text-white rounded-2xl hover:from-blue-600 hover:to-cyan-700 
                                     transition-all font-bold text-lg flex items-center justify-center gap-3
                                     shadow-lg hover:shadow-xl transform hover:scale-105"
                    >
                      <Truck className="w-5 h-5" />
                      Track Order
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default MyOrdersPage;
