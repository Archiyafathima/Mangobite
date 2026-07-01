import {
  Table,
  Tabs,
  Input,
  Tag,
  Button,
  Space,
  Pagination,
  Tooltip,
} from "antd";
import {
  SearchOutlined,
  FilterOutlined,
  SortAscendingOutlined,
  MoreOutlined,
  LeftOutlined,
  RightOutlined,
} from "@ant-design/icons";

import { Eye, RefreshCw, ChevronLeft, ArrowRight } from "lucide-react";

const ProductImg = "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=800";
const MobilePhone = "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?q=80&w=800";

import { Link } from "react-router-dom";

const SellerOrderManagement = () => {
  const { TabPane } = Tabs;

  const dataSource = [
    {
      key: "1",
      no: 1,
      orderId: "#ORD0001",
      product: "Wireless Bluetooth Headphones",
      productImage: ProductImg,
      productImagetwo: MobilePhone,
      qty: "01",
      price: "49.99",
      method: "Credit Card",
      payment: "Paid",
      status: "Delivered",
    },
    {
      key: "2",
      no: 2,
      orderId: "#ORD0001",
      product: "Men's T-Shirt",
      productImage: ProductImg,
      productImagetwo: MobilePhone,
      qty: "01",
      price: "14.99",
      method: "UPI",
      payment: "Unpaid",
      status: "Pending",
    },
    {
      key: "3",
      no: 3,
      orderId: "#ORD0001",
      product: "Smartphone XYZ",
      productImage: ProductImg,
      productImagetwo: MobilePhone,
      qty: "02",
      price: "79.99",
      method: "Cod",
      payment: "Unpaid",
      status: "Canceled",
    },
    {
      key: "4",
      no: 4,
      orderId: "#ORD0002",
      product: "Redmi Note 10 Pro",
      productImage: ProductImg,
      productImagetwo: MobilePhone,
      qty: "02",
      price: "79.99",
      method: "UPI",
      payment: "Unpaid",
      status: "Canceled",
    },
    {
      key: "5",
      no: 5,
      orderId: "#ORD0005",
      product: "Iphone 13 Pro Max",
      productImage: ProductImg,
      productImagetwo: MobilePhone,
      qty: "02",
      price: "79.99",
      method: "Credit Card",
      payment: "Unpaid",
      status: "Canceled",
    },
  ];

  const columns = [
    {
      title: "No.",
      dataIndex: "no",
      width: 30,
    },
    {
      title: "Order Id",
      dataIndex: "orderId",
    },
    {
      title: "Product",
      dataIndex: "product",
      key: "product",
      render: (_, record) => (
        <div className="flex items-center gap-2 relative">
          <div className="relative">
            <img
              src={record.productImage}
              alt={record.product}
              className="w-8 h-8 rounded-full object-cover border right-4 absolute"
            />
            <img
              src={record.productImagetwo}
              alt={record.product}
              className="w-8 h-8 rounded-full object-cover border"
            />
          </div>

          <span className="text-sm font-medium underline cursor-pointer">
            {record.product.length > 20
              ? `${record.product.substring(0, 20)}...`
              : record.product}
          </span>
        </div>
      ),
    },
    {
      title: "Qty",
      dataIndex: "qty",
    },
    {
      title: "Price",
      dataIndex: "price",
      render: (price) => `${price}`,
    },
    {
      title: "Type",
      dataIndex: "method",
      render: (method) => <span>{method}</span>,
    },
    {
      title: "Payment",
      dataIndex: "payment",
      render: (status) =>
        status === "Paid" ? (
          <Tag color="green">● Paid</Tag>
        ) : (
          <Tag color="red">● Unpaid</Tag>
        ),
    },
    {
      title: "Status",
      dataIndex: "status",
      render: (status) => {
        const color =
          status === "Delivered"
            ? "green"
            : status === "Pending"
              ? "gold"
              : "red";
        return <Tag color={color}>{status}</Tag>;
      },
    },
    {
      title: "Update",
      dataIndex: "update",
      render: () => (
        <div className="flex items-center gap-4 cursor-pointer">
          <Tooltip title="View Details">
            <Link to="/admin/orderdetails">
              <Eye size={16} strokeWidth={2} />
            </Link>
          </Tooltip>
        </div>
      ),
    },
  ];

  return (
    <>
      <div className="bg-white rounded-xl border p-6 shadow-sm">
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-lg font-semibold text-gray-800">Order List</h2>

          <div className="flex items-center gap-3">
            {/* <button className="flex items-center gap-2 bg-amber-500 hover:bg-amber-600 text-white text-sm px-4 py-2 rounded-md">
        <span className="text-lg leading-none">+</span>
        Add Order
      </button> */}
          </div>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-5">
          {/* Total Orders */}
          <div className="border rounded-xl p-5">
            <div className="flex justify-between">
              <p className="text-sm text-gray-500">Total Orders</p>
              {/* <span className="text-gray-400">⋮</span> */}
            </div>

            <h2 className="text-2xl font-bold mt-2">1,240</h2>

            <p className="text-xs text-green-500 mt-1">↑ 14.4%</p>
            <p className="text-xs text-gray-400 mt-1">Last 7 days</p>
          </div>

          {/* New Orders */}
          <div className="border rounded-xl p-5">
            <div className="flex justify-between">
              <p className="text-sm text-gray-500">New Orders</p>
              {/* <span className="text-gray-400">⋮</span> */}
            </div>

            <h2 className="text-2xl font-bold mt-2">240</h2>

            <p className="text-xs text-green-500 mt-1">↑ 20%</p>
            <p className="text-xs text-gray-400 mt-1">Last 7 days</p>
          </div>

          {/* Completed Orders */}
          <div className="border rounded-xl p-5">
            <div className="flex justify-between">
              <p className="text-sm text-gray-500">Completed Orders</p>
              {/* <span className="text-gray-400">⋮</span> */}
            </div>

            <h2 className="text-2xl font-bold mt-2">960</h2>

            <p className="text-xs text-green-500 mt-1">85%</p>
            <p className="text-xs text-gray-400 mt-1">Last 7 days</p>
          </div>

          {/* Canceled Orders */}
          <div className="border rounded-xl p-5">
            <div className="flex justify-between">
              <p className="text-sm text-gray-500">Canceled Orders</p>
              {/* <span className="text-gray-400">⋮</span> */}
            </div>

            <h2 className="text-2xl font-bold mt-2">87</h2>

            <p className="text-xs text-red-500 mt-1">↓ 5%</p>
            <p className="text-xs text-gray-400 mt-1">Last 7 days</p>
          </div>
        </div>

        <div className="bg-white rounded-xl">
          <div className="flex flex-col items-center">
            <div className="w-full">
              <Table
                className="custom-pagination"
                columns={columns}
                dataSource={dataSource}
                pagination={false}
              />
              <div className="flex items-center justify-between mt-8">
                {/* Previous */}
                <Button
                  icon={<ChevronLeft size={20} strokeWidth={1} />}
                  className="flex items-center gap-1"
                >
                  Previous
                </Button>

                {/* Pagination Center */}
                <Pagination
                  current={1}
                  total={240}
                  pageSize={10}
                  showSizeChanger={false}
                  showQuickJumper={false}
                  className="custom-pagination"
                />

                {/* Next */}
                <Button
                  icon={<RightOutlined />}
                  className="flex items-center gap-1"
                >
                  Next
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default SellerOrderManagement;
