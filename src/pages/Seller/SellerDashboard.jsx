import { Table, Tag, Button } from "antd";
import { FilterOutlined } from "@ant-design/icons";
import { Filter } from "lucide-react";

const SellerDashboard = () => {
  const columns = [
    {
      title: "No",
      dataIndex: "no",
      key: "no",
      width: 70,
    },
    {
      title: "Customer ID",
      dataIndex: "customerId",
      key: "customerId",
    },
    {
      title: "Order Date",
      dataIndex: "orderDate",
      key: "orderDate",
    },
    {
      title: "Amount",
      dataIndex: "amount",
      key: "amount",
      render: (amount) => <span className="font-medium">{amount}</span>,
    },
    {
      title: "Status",
      dataIndex: "status",
      key: "status",
      render: (status) => (
        <span className="flex items-center gap-2">
          <span
            className={`w-2 h-2 rounded-full ${
              status === "Paid" ? "bg-green-500" : "bg-yellow-400"
            }`}
          />
          {status}
        </span>
      ),
    },
  ];

  const dataSource = [
    {
      key: "1",
      no: "1.",
      customerId: "#6545",
      orderDate: "01 Oct | 11:29 am",
      amount: "640",
      status: "Paid",
    },
    {
      key: "2",
      no: "2.",
      customerId: "#5412",
      orderDate: "10 Jun | 11:29 am",
      amount: "557",
      status: "Pending",
    },
    {
      key: "3",
      no: "3.",
      customerId: "#6622",
      orderDate: "22 Mar | 10:00 am",
      amount: "156",
      status: "Paid",
    },
    {
      key: "4",
      no: "4.",
      customerId: "#6462",
      orderDate: "23 Sep | 01:00 am",
      amount: "265",
      status: "Paid",
    },
    {
      key: "5",
      no: "5.",
      customerId: "#6462",
      orderDate: "02 Nov | 11:29 am",
      amount: "265",
      status: "Paid",
    },
  ];

  const topselling = [
    {
      title: "PRODUCT",
      dataIndex: "product",
      key: "product",
      render: (_, record) => (
        <div className="flex items-center gap-3">
          <img
            src={record.image}
            alt={record.product}
            className="w-10 h-10 rounded-md object-cover"
          />
          <span className="font-medium text-gray-800">{record.product}</span>
        </div>
      ),
    },
    {
      title: "TOTAL ORDER",
      dataIndex: "totalOrder",
      key: "totalOrder",
    },
    {
      title: "PRICE",
      dataIndex: "price",
      key: "price",
      render: (price) => (
        <span className="font-semibold text-gray-800">{price}</span>
      ),
    },
    {
      title: "STATUS",
      dataIndex: "status",
      key: "status",
      render: (status) => (
        <span className="flex items-center gap-2">
          <span
            className={`w-2 h-2 rounded-full ${
              status === "Stock" ? "bg-green-500" : "bg-red-500"
            }`}
          />
          <span
            className={`${
              status === "Stock" ? "text-green-600" : "text-red-500"
            }`}
          >
            {status}
          </span>
        </span>
      ),
    },
  ];

  const topsellingdata = [
    {
      key: "1",
      product: "Apple iPhone 13",
      totalOrder: 104,
      status: "Stock",
      price: "$999.00",
      image: "/src/img/phone.png",
    },
    {
      key: "2",
      product: "Nike Air Jordan",
      totalOrder: 56,
      status: "Stock out",
      price: "$999.00",
      image: "/src/img/phone.png",
    },
    {
      key: "3",
      product: "T-shirt",
      totalOrder: 266,
      status: "Stock",
      price: "$999.00",
      image: "/src/img/phone.png",
    },
    {
      key: "4",
      product: "Cross Bag",
      totalOrder: 506,
      status: "Stock",
      price: "$999.00",
      image: "/src/img/phone.png",
    },
  ];

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-5">
        {/* Total Sales */}
        <div className="bg-white rounded-xl shadow-sm border p-6 relative">
          <div className="flex justify-between items-start">
            <div>
              <h3 className="text-sm font-semibold text-gray-800">
                Total Sales
              </h3>
              <p className="text-xs text-gray-400 mt-1">Last 7 days</p>
            </div>
            <span className="text-gray-400 text-xl">⋮</span>
          </div>

          <div className="mt-6">
            <div className="flex items-center gap-3">
              <h2 className="text-3xl font-bold text-gray-900">$350K</h2>
              <span className="text-sm text-green-500 font-medium">
                Sales ↑ 10.4%
              </span>
            </div>
            <p className="text-sm text-gray-400 mt-2">
              Previous 7days <span className="text-blue-500">($235)</span>
            </p>
          </div>
        </div>

        {/* Total Orders */}
        <div className="bg-white rounded-xl shadow-sm border p-6 relative">
          <div className="flex justify-between items-start">
            <div>
              <h3 className="text-sm font-semibold text-gray-800">
                Total Orders
              </h3>
              <p className="text-xs text-gray-400 mt-1">Last 7 days</p>
            </div>
            <span className="text-gray-400 text-xl">⋮</span>
          </div>

          <div className="mt-6">
            <div className="flex items-center gap-3">
              <h2 className="text-3xl font-bold text-gray-900">10.7K</h2>
              <span className="text-sm text-green-500 font-medium">
                order ↑ 14.4%
              </span>
            </div>
            <p className="text-sm text-gray-400 mt-2">
              Previous 7days <span className="text-blue-500">(7.6k)</span>
            </p>
          </div>
        </div>

        {/* Pending & Canceled */}
        <div className="bg-white rounded-xl shadow-sm border p-6 relative">
          <div className="flex justify-between items-start">
            <div>
              <h3 className="text-sm font-semibold text-gray-800">
                Pending & Canceled
              </h3>
              <p className="text-xs text-gray-400 mt-1">Last 7 days</p>
            </div>
            <span className="text-gray-400 text-xl">⋮</span>
          </div>

          <div className="mt-6 grid grid-cols-2 gap-6">
            <div>
              <p className="text-sm text-gray-500">Pending</p>
              <h2 className="text-2xl font-bold text-gray-900 mt-1">509</h2>
              <p className="text-sm text-green-500 mt-1">user 204</p>
            </div>

            <div className="border-l pl-6">
              <p className="text-sm text-gray-500">Canceled</p>
              <h2 className="text-2xl font-bold text-red-500 mt-1">94</h2>
              <p className="text-sm text-red-500 mt-1">↓ 14.4%</p>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl border shadow-sm p-6 mb-5">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-semibold text-gray-800">
            Best selling product
          </h2>

          {/* <Button
            icon={<FilterOutlined />}
            className="bg-green-500 text-white border-none hover:bg-green-600"
          >
            Filter
          </Button> */}
        </div>

        <Table
          columns={topselling}
          dataSource={topsellingdata}
          pagination={false}
          className="ant-table-custom"
        />
      </div>

      <div className="bg-white rounded-xl border shadow-sm p-6">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-semibold text-gray-800">Transaction</h2>
          {/* <div className='flex gap-3'>
          <button
                className="bg-green-500 hover:bg-green-600 border-none flex px-3 py-2 rounded-md text-white items-center gap-1 text-sm"> 
                <Filter  />
                Filter
              </button> 
              <button className="px-4 py-1.5 text-sm text-amber-600 border border-amber-500 rounded-full hover:bg-blue-50">
              Details
            </button>
          </div> */}
        </div>

        <Table
          className="ant-table-custom"
          columns={columns}
          dataSource={dataSource}
          pagination={false}
        />
      </div>
    </>
  );
};

export default SellerDashboard;
