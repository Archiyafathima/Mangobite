import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

import {
  SearchOutlined,
  FilterOutlined,
  SortAscendingOutlined,
  MoreOutlined,
  LeftOutlined,
  RightOutlined,
  MessageOutlined,
  DeleteOutlined,
} from "@ant-design/icons";

import { Users, UserPlus, Eye, TrendingUp } from "lucide-react";

import { Table, Pagination, Button } from "antd";

const SellerCustomerList = () => {
  const data = [
    { day: "Jan", value: 500 },
    { day: "Feb", value: 40000 },
    { day: "Mar", value: 18000 },
    { day: "Apr", value: 50000 },
    { day: "May", value: 24000 },
    { day: "Jun", value: 34000 },
    { day: "Jul", value: 1000 },
    { day: "Aug", value: 2000 },
    { day: "Sep", value: 800 },
    { day: "Oct", value: 500 },
    { day: "Nov", value: 100 },
    { day: "Dec", value: 30000 },
  ];

  const dataSource = [
    {
      key: "1",
      name: "John Doe",
      Image:
        "https://images.unsplash.com/photo-1498049794561-7780e7231661?w=100",
      email: "johndoe@gmail.com",
      orders: 25,
      total: "3,450.00",
      status: "Active",
    },
    {
      key: "2",
      name: "Jane Smith",
      Image:
        "https://images.unsplash.com/photo-1498049794561-7780e7231661?w=100",
      email: "johndoe@gmail.com",
      orders: 5,
      total: "250.00",
      status: "Inactive",
    },
    {
      key: "3",
      name: "Emily Davis",
      Image:
        "https://images.unsplash.com/photo-1498049794561-7780e7231661?w=100",
      email: "mark@gmail.com",
      orders: 30,
      total: "4,600.00",
      status: "VIP",
    },
  ];

  const columns = [
    {
      title: "Name",
      dataIndex: "name",
      key: "name",
      render: (text, record) => (
        <div className="flex items-center gap-3">
          <img
            src={record.Image}
            alt=""
            className="w-10 h-10 rounded-md object-cover border"
          />
          <span className="font-medium text-gray-800">{text}</span>
        </div>
      ),
    },
    {
      title: "Email",
      dataIndex: "email",
      key: "email",
    },
    {
      title: "Order Count",
      dataIndex: "orders",
      key: "orders",
    },
    {
      title: "Total Spend",
      dataIndex: "total",
      key: "total",
      render: (value) => <span className="font-medium">{value}</span>,
    },
    {
      title: "Status",
      dataIndex: "status",
      key: "status",
      render: (status) => {
        const color =
          status === "Active"
            ? "green"
            : status === "Inactive"
            ? "red"
            : "gold";

        return (
          <span className="flex items-center gap-2">
            <span
              className={`w-2 h-2 rounded-full ${
                color === "green"
                  ? "bg-green-500"
                  : color === "red"
                  ? "bg-red-500"
                  : "bg-yellow-400"
              }`}
            />
            <span className="text-sm">{status}</span>
          </span>
        );
      },
    },
    {
      title: "Action",
      key: "action",
      render: () => (
        <div className="flex gap-3 text-gray-500">
          {/* <MessageOutlined className="cursor-pointer hover:text-green-500" /> */}
          <DeleteOutlined className="cursor-pointer hover:text-red-500" />
        </div>
      ),
    },
  ];

  return (
    <>
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* LEFT STATS */}
        <div className="space-y-4">
          {[
            {
              title: "Total Customers",
              value: "11,040",
              inc: "+14.4%",
              icon: <Users size={24} className="text-amber-600" />,
            },
            {
              title: "New Customers",
              value: "2,370",
              inc: "+20%",
              icon: <UserPlus size={24} className="text-emerald-600" />,
            },
            {
              title: "Visitor",
              value: "250k",
              inc: "+20%",
              icon: <Eye size={24} className="text-blue-600" />,
            },
          ].map((item, i) => (
            <div key={i} className="bg-white rounded-xl border p-5 shadow-sm">
              <div className="flex justify-between">
                <p className="text-sm text-black-400">{item.title}</p>
                <span className="text-gray-400">{item.icon}</span>
              </div>
              <h2 className="text-2xl font-bold mt-2">{item.value}</h2>
              <p className="text-xs text-green-500 mt-1">↑ {item.inc}</p>
              <p className="text-xs text-gray-400">Last 7 days</p>
            </div>
          ))}
        </div>

        {/* CUSTOMER OVERVIEW */}
        <div className="lg:col-span-3 bg-white rounded-xl border p-6 shadow-sm">
          {/* CHART */}
          <div className="h-64">
            <ResponsiveContainer width="100%" height="410">
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="color" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#FFC107 " stopOpacity={0.4} />
                    <stop
                      offset="100%"
                      stopColor="#FFECB3"
                      stopOpacity={0.05}
                    />
                  </linearGradient>
                </defs>

                <XAxis
                  tick={{ fontSize: 12 }}
                  dataKey="day"
                  axisLine={false}
                  tickLine={false}
                />

                <YAxis
                  tick={{ fontSize: 12 }}
                  axisLine={false}
                  width={40}
                  tickLine={false}
                />

                <Tooltip />

                <Area
                  type="monotone"
                  dataKey="value"
                  stroke="#FFBF00"
                  fill="url(#color)"
                  strokeWidth={2}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl border shadow-sm p-6 mt-5">
        <h2 className="text-lg font-semibold mb-4">Customer Details</h2>
        <Table
          className="ant-table-custom"
          columns={columns}
          dataSource={dataSource}
          pagination={false}
        />

        {/* Pagination */}
        <div className="flex items-center justify-between mt-6">
          {/* Previous */}
          <Button icon={<LeftOutlined />} className="flex items-center gap-1">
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
          <Button icon={<RightOutlined />} className="flex items-center gap-1">
            Next
          </Button>
        </div>
      </div>
    </>
  );
};

export default SellerCustomerList;
