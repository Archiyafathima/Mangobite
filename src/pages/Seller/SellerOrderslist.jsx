import { Table, Pagination, Button } from "antd";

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

const SellerOrderslist = () => {
  const dataSource = [
    {
      key: "1",
      Orderid: "#0123",
      name: "John Doe",
      Image:
        "https://images.unsplash.com/photo-1498049794561-7780e7231661?w=100",
      email: "johndoe@gmail.com",
      orderdate: "02-05-2025",
      status: "Placed",
    },
    {
      key: "2",
      Orderid: "#0343",
      name: "Mark Doe",
      Image:
        "https://images.unsplash.com/photo-1498049794561-7780e7231661?w=100",
      email: "mark@gmail.com",
      orderdate: "11-09-2025",
      status: "Shipped",
    },
    {
      key: "3",
      Orderid: "#0343",
      name: "Vinth Joy",
      Image:
        "https://images.unsplash.com/photo-1498049794561-7780e7231661?w=100",
      email: "mark@gmail.com",
      orderdate: "11-09-2025",
      status: "Deliverd",
    },
    {
      key: "4",
      Orderid: "#0343",
      name: "Vinth Joy",
      Image:
        "https://images.unsplash.com/photo-1498049794561-7780e7231661?w=100",
      email: "mark@gmail.com",
      orderdate: "12-09-2025",
      status: "Canceled",
    },
  ];

  const columns = [
    {
      title: "Order ID",
      dataIndex: "Orderid",
      key: "Orderid",
    },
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
      title: "Order Date",
      dataIndex: "orderdate",
      key: "orderdate",
    },
    {
      title: "Status",
      dataIndex: "status",
      key: "status",
      render: (status) => {
        const color =
          status === "Placed" ? "red" : status === "Shipped" ? "green" : "Blue";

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
    <div className="bg-white rounded-xl border p-6 shadow-sm">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-lg font-semibold text-gray-800">Orders</h2>
      </div>
      <div>
        <Table
          className="ant-table-custom"
          columns={columns}
          dataSource={dataSource}
          pagination={false}
        />
      </div>
    </div>
  );
};

export default SellerOrderslist;
