import React from "react";
import { Link } from "react-router-dom";
const headphone = "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=800";
const laptop_2 = "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?q=80&w=800";
//import OrderItemsDetails from "./OrderItemsDetails.jsx";

const SellerOrderDetail = () => {
  return (
    <div className="flex flex-col w-full">
      <Link
        className="block text-xs underline mb-2 text-right text-blue-600"
        to="/seller/orders"
      >
        Back to Orders
      </Link>
      <div className="border border-gray-200 p-3 rounded-lg flex flex-col bg-white shadow-sm mb-4">
        <div className="flex flex-col gap-5">
          {/* header row states and date */}
          <div className="flex gap-2 items-center border-b pb-3">
            <span className="bg-orange-100 text-orange-600 font-semibold px-3 py-1 rounded-full text-xs tracking-wide">
              Placed
            </span>
            <span className="text-gray-300">|</span>
            <span className="text-xs font-medium text-gray-700 capitalize">
              order-date: 01-12-20206
            </span>
          </div>
          {/* content row product user and actions */}
          <div className="flex flex-wrap md:flex-nowrap justify-between gap-4">
            {/* product info  */}
            <div className="flex gap-3 flex-1 min-w-[250px]">
              <Link
                to="/seller/orderitemdetails"
                className="flex gap-3 flex-1 min-w-[250px]"
              >
                <div className="w-20 h-20 flex-shrink-0">
                  <img
                    src={headphone}
                    alt="headphone"
                    className="w-full h-full object-cover rounded-lg border"
                  />
                </div>
                <div className="flex flex-col gap-1 items-start">
                  <h3 className="text-sm font-bold text-gray-900">
                    Product ID:
                    <span className="font-mono text-blue-900 text-sm font-medium pl-1">
                      abc12345
                    </span>
                  </h3>
                  <p className="text-sm  text-gray-600 leading-snug">
                    Blue & Slik Saree | Linen kutra &{" "}
                    <span className="text-blue-500 text-xs">+2 more items</span>
                  </p>
                  <p className="text-base font-bold text-gray-900">
                    Rs: 12,500
                  </p>
                </div>
              </Link>
            </div>
            {/* user details  */}
            <div className="flex-1 border-l pl-4 min-w-[200px]">
              <h4 className="text-xs font-semibold text-gray-500 captilaize mb-2">
                Customer Details
              </h4>
              <ul className="text-xs flex flex-col gap-1.5">
                <li className="text-gray-800">
                  User:{" "}
                  <span className="font-semibold text-gray-500">
                    User12345678
                  </span>
                </li>
                <li className="text-gray-800">
                  E-mail:{" "}
                  <span className="font-semibold text-gray-500">
                    user@gmail.com
                  </span>
                </li>
                <li className="text-gray-800">
                  Mobile No:{" "}
                  <span className="font-semibold text-gray-500">
                    9677 12345
                  </span>
                </li>

                <li className="text-gray-800">
                  Address:
                  <span className="font-semibold text-gray-500 text-xs">
                    No:5, 6th cross street, Vettuvankeni, Chennai - 41
                  </span>
                </li>
              </ul>
            </div>

            {/* action section  */}

            <div className="flex flex-col gap-3 min-w-[150px] justify-center bg-gray-50 rounded-xl">
              <label className="text-[10px] font-semibold text-gray-500 capitalize">
                Change Stauts
              </label>
              <select
                name=""
                id=""
                className="text-sm border rounded-md p-2 bg-white outline-none focus:ring-2 focus:ring-green-500"
              >
                <option value="Pending">Pending</option>
                <option value="dispatched">Dispatched</option>
                <option value="deliverd">Delivered</option>
                <option value="canceled">Canceled</option>
              </select>
              <button className="bg-green-600 hover:bg-green-700 transition-colors py-2 px-4 text-sm font-bold text-white rounded-md shadow-sm">
                Update Order
              </button>
            </div>
          </div>
        </div>
      </div>
      <div className="border border-gray-200 p-3 rounded-lg flex flex-col bg-white shadow-sm mb-4">
        <div className="flex flex-col gap-5">
          {/* header row states and date */}
          <div className="flex gap-2 items-center border-b pb-3">
            <span className="bg-green-100 text-green-600 font-semibold px-3 py-1 rounded-full text-xs tracking-wide">
              Deliverd
            </span>
            <span className="text-gray-300">|</span>
            <span className="text-xs font-medium text-gray-700 capitalize">
              order-date: 01-12-20206
            </span>
          </div>
          {/* content row product user and actions */}
          <div className="flex flex-wrap md:flex-nowrap justify-between gap-4">
            {/* product info  */}
            <div className="flex gap-3 flex-1 min-w-[250px]">
              <div className="w-20 h-20 flex-shrink-0">
                <img
                  src={laptop_2}
                  alt="headphone"
                  className="w-full h-full object-cover rounded-lg border"
                />
              </div>
              <div className="flex flex-col gap-1 items-start">
                <h3 className="text-sm font-bold text-gray-900">
                  Product ID:
                  <span className="font-mono text-blue-900 text-sm font-medium pl-1">
                    abc12345
                  </span>
                </h3>
                <p className="text-sm  text-gray-600 leading-snug">
                  Blue & Slik Saree | Linen kutra &{" "}
                  <span className="text-blue-500 text-xs">+2 more items</span>
                </p>
                <p className="text-base font-bold text-gray-900">Rs: 8,500</p>
              </div>
            </div>
            {/* user details  */}
            <div className="flex-1 border-l pl-4 min-w-[200px]">
              <h4 className="text-xs font-semibold text-gray-500 captilaize mb-2">
                Customer Details
              </h4>
              <ul className="text-xs flex flex-col gap-1.5">
                <li className="text-gray-800">
                  User:{" "}
                  <span className="font-semibold text-gray-500">
                    User12345678
                  </span>
                </li>
                <li className="text-gray-800">
                  E-mail:{" "}
                  <span className="font-semibold text-gray-500">
                    user@gmail.com
                  </span>
                </li>
                <li className="text-gray-800">
                  Mobile No:{" "}
                  <span className="font-semibold text-gray-500">
                    9677 12345
                  </span>
                </li>

                <li className="text-gray-800">
                  Address:
                  <span className="font-semibold text-gray-500 text-xs">
                    No:5, 6th cross street, Vettuvankeni, Chennai - 41
                  </span>
                </li>
              </ul>
            </div>

            {/* action section  */}

            <div className="flex flex-col gap-3 min-w-[150px] justify-center bg-gray-50 rounded-xl">
              <label className="text-[10px] font-semibold text-gray-500 capitalize">
                Change Stauts
              </label>
              <select
                name=""
                id=""
                className="text-sm border rounded-md p-2 bg-white outline-none focus:ring-2 focus:ring-green-500"
              >
                <option value="Pending">Pending</option>
                <option value="dispatched">Dispatched</option>
                <option value="deliverd">Delivered</option>
                <option value="canceled">Canceled</option>
              </select>
              <button className="bg-green-600 hover:bg-green-700 transition-colors py-2 px-4 text-sm font-bold text-white rounded-md shadow-sm">
                Update Order
              </button>
            </div>
          </div>
        </div>
      </div>
      <div className="border border-gray-200 p-3 rounded-lg flex flex-col bg-white shadow-sm mb-4">
        <div className="flex flex-col gap-5">
          {/* header row states and date */}
          <div className="flex gap-2 items-center border-b pb-3">
            <span className="bg-orange-100 text-orange-600 font-semibold px-3 py-1 rounded-full text-xs tracking-wide">
              Pending
            </span>
            <span className="text-gray-300">|</span>
            <span className="text-xs font-medium text-gray-700 capitalize">
              order-date: 01-12-20206
            </span>
          </div>
          {/* content row product user and actions */}
          <div className="flex flex-wrap md:flex-nowrap justify-between gap-4">
            {/* product info  */}
            <div className="flex gap-3 flex-1 min-w-[250px]">
              <div className="w-20 h-20 flex-shrink-0">
                <img
                  src={headphone}
                  alt="headphone"
                  className="w-full h-full object-cover rounded-lg border"
                />
              </div>
              <div className="flex flex-col gap-1 items-start">
                <h3 className="text-sm font-bold text-gray-900">
                  Product ID:
                  <span className="font-mono text-blue-900 text-sm font-medium pl-1">
                    abc12345
                  </span>
                </h3>
                <p className="text-sm  text-gray-600 leading-snug">
                  Blue & Slik Saree | Linen kutra &{" "}
                  <span className="text-blue-500 text-xs">+2 more items</span>
                </p>
                <p className="text-base font-bold text-gray-900">Rs: 25,500</p>
              </div>
            </div>
            {/* user details  */}
            <div className="flex-1 border-l pl-4 min-w-[200px]">
              <h4 className="text-xs font-semibold text-gray-500 captilaize mb-2">
                Customer Details
              </h4>
              <ul className="text-xs flex flex-col gap-1.5">
                <li className="text-gray-800">
                  User:{" "}
                  <span className="font-semibold text-gray-500">
                    User12345678
                  </span>
                </li>
                <li className="text-gray-800">
                  E-mail:{" "}
                  <span className="font-semibold text-gray-500">
                    user@gmail.com
                  </span>
                </li>
                <li className="text-gray-800">
                  Mobile No:{" "}
                  <span className="font-semibold text-gray-500">
                    9677 12345
                  </span>
                </li>

                <li className="text-gray-800">
                  Address:
                  <span className="font-semibold text-gray-500 text-xs">
                    No:5, 6th cross street, Vettuvankeni, Chennai - 41
                  </span>
                </li>
              </ul>
            </div>

            {/* action section  */}

            <div className="flex flex-col gap-3 min-w-[150px] justify-center bg-gray-50 rounded-xl">
              <label className="text-[10px] font-semibold text-gray-500 capitalize">
                Change Stauts
              </label>
              <select
                name=""
                id=""
                className="text-sm border rounded-md p-2 bg-white outline-none focus:ring-2 focus:ring-green-500"
              >
                <option value="Pending">Pending</option>
                <option value="dispatched">Dispatched</option>
                <option value="deliverd">Delivered</option>
                <option value="canceled">Canceled</option>
              </select>
              <button className="bg-green-600 hover:bg-green-700 transition-colors py-2 px-4 text-sm font-bold text-white rounded-md shadow-sm">
                Update Order
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SellerOrderDetail;
