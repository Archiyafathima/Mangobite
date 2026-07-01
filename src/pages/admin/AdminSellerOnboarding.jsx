import React, { useEffect, useState } from "react";
import {
  Table,
  Tag,
  Button,
  Space,
  Card,
  Statistic,
  Row,
  Col,
  Modal,
  Descriptions,
  Divider,
  Image,
  message,
} from "antd";
import {
  EyeOutlined,
  CheckCircleOutlined,
  CloseCircleOutlined,
  UserOutlined,
  ShopOutlined,
  ClockCircleOutlined,
  PhoneOutlined,
  MailOutlined,
  EnvironmentOutlined,
  BankOutlined,
  SafetyCertificateOutlined,
  FileTextOutlined,
  DownloadOutlined,
} from "@ant-design/icons";
import {
  Users,
  Store,
  ShieldCheck,
  AlertCircle,
  Truck,
  CreditCard,
  MapPin,
  FileSearch,
} from "lucide-react";

const AdminSellerOnboarding = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedSeller, setSelectedSeller] = useState(null);

  const [countOfApplicants, setCountOfApplicants] = useState(0);
  const [countOfPendingApplicants, setCountOfPendingApplicants] = useState(0);
  const [countOfApprovedApplicant, setCountOfApprovedApplicant] = useState(0);
  const [onboardingData, setOnboardingData] = useState([]);
  const [approved, setApproved] = useState(false);
  

  // const [countOfApproved, setCountOfApproved] = useState(0);
  // const [countOfRejected, setCountOfRejected] = useState(0);
  // const [countOfUnderReview, setCountOfUnderReview] = useState(0);

  // Mock data representing seller applications with full onboarding details and documents
  const dataSource = [
    {
      key: "1",
      storeName: "TechNova Solutions",
      sellerName: "John Smith",
      email: "john.smith@technova.com",
      mobile: "+91 98765 43210",
      status: "Pending",
      appliedDate: "2024-03-15",
      category: "Electronics",
      hasGst: true,
      gstNumber: "22AAAAA0000A1Z5",
      panNumber: "ABCDE1234F",
      pickupAddress: "123 Tech Park, Whitefield, Bangalore, Karnataka - 560066",
      bankName: "HDFC Bank",
      accountNumber: "50100432109876",
      ifscCode: "HDFC0000123",
      shippingPreference: "HomeMart Logistics",
      taxDocument: "https://images.unsplash.com/photo-1568667256549-094345857637?w=800", // Sample GST image
      docType: "image",
    },
    {
      key: "2",
      storeName: "Organic Greens",
      sellerName: "Sarah J.",
      email: "sarah@organicgreens.com",
      mobile: "+91 87654 32109",
      status: "Approved",
      appliedDate: "2024-03-12",
      category: "Grocery",
      hasGst: true,
      gstNumber: "07BBBBB1111B2Z6",
      panNumber: "FGHIJ5678K",
      pickupAddress: "45 Green Way, Sector 15, Gurgaon, Haryana - 122001",
      bankName: "ICICI Bank",
      accountNumber: "001122334455",
      ifscCode: "ICIC0000456",
      shippingPreference: "Self Shipping",
      taxDocument: "https://images.unsplash.com/photo-1621607512214-68297480165e?w=800",
      docType: "image",
    },
    {
      key: "3",
      storeName: "Luxe Fashion Hub",
      sellerName: "Michael Brown",
      email: "m.brown@luxefashion.com",
      mobile: "+91 76543 21098",
      status: "Under Review",
      appliedDate: "2024-03-14",
      category: "Fashion",
      hasGst: false,
      gstNumber: "",
      panNumber: "LMNOP9012Q",
      pickupAddress: "Fashion Towers, Bandra West, Mumbai, Maharashtra - 400050",
      bankName: "Axis Bank",
      accountNumber: "912010012345678",
      ifscCode: "UTIB0000789",
      shippingPreference: "HomeMart Logistics",
      taxDocument: "https://images.unsplash.com/photo-1621607512214-68297480165e?w=800", // Sample for regular file
      docType: "pdf",
    },
    {
      key: "4",
      storeName: "Home Comforts",
      sellerName: "Emma Wilson",
      email: "emma@homecomforts.in",
      mobile: "+91 99887 76655",
      status: "Rejected",
      appliedDate: "2024-03-10",
      category: "Home Decor",
      hasGst: true,
      gstNumber: "19DDDDD3333D4Z8",
      panNumber: "RSTUV3456W",
      pickupAddress: "Flat 202, Joy Residency, Salt Lake, Kolkata, WB - 700091",
      bankName: "State Bank of India",
      accountNumber: "30554433221",
      ifscCode: "SBIN0001234",
      shippingPreference: "Self Shipping",
      taxDocument: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800",
      docType: "image",
    },
  ];

  const handleView = (record) => {
    setSelectedSeller(record);
    setIsModalOpen(true);
  };

  useEffect(() => {
    fetchCountOfApplicants();
    fetchPendingApplicants();
    countOfApprovedApplicants();
    fetchOnboardingData();
  }, []);

  const fetchCountOfApplicants = async() => {

    try{
      const res = await fetch("/api/seller/get/count-of-applicants", {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
      })
      const data = await res.json();
      if(data.success == false){
        message.error(data.errMessage);
      }
      setCountOfApplicants(data);
    }
    catch(error){
      console.log(error);
    }
  
  }

  const fetchPendingApplicants = async() => {
    try{
      const res = await fetch("/api/seller/get/count-of-applicants-pending", {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
      })
      const data = await res.json();
      if(data.success == false){
        message.error(data.errMessage);
      }
      setCountOfPendingApplicants(data);
    }
    catch(error){
      console.log(error);
    }
  }

  const countOfApprovedApplicants = async() => {
    try{
      const res = await fetch("/api/seller/get/count-of-applicants-approved", {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
      })
      const data = await res.json();
      if(data.success == false){
        message.error(data.errMessage);
      }
      console.log("Approved Applicants : ", data);
      setCountOfApprovedApplicant(data);
    }
    catch(error){
      console.log(error);
    }
  }

  const ApproveOnboardingRecord = async (sellerId) => {
    try {
      const res = await fetch(`/api/seller/admin/seller/${sellerId}/approve`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ sellerId }),
      });
      const data = await res.text();
      
      if (data.success === false) {
        message.error(data.errMessage || "Failed to approve seller");
        return;
      }

      message.success("Seller application approved!");
      
      // Instant update for the modal
      setSelectedSeller(prev => ({ ...prev, sellerStatus: "Approved" }));
      
      // Refresh list and stats
      fetchOnboardingData();
      fetchCountOfApplicants();
      fetchPendingApplicants();
      countOfApprovedApplicants();
    } catch (error) {
      console.log(error);
      message.error("An error occurred during approval");
    }
  };

  const RejectOnboardingRecord = async (sellerId) => {
    try {
      const res = await fetch(`/api/seller/admin/seller/${sellerId}/reject`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ sellerId }),
      });
      const data = await res.json();

      if (data.success === false) {
        message.error(data.errMessage || "Failed to reject seller");
        return;
      }

      message.success("Seller application rejected");
      
      // Instant update for the modal
      setSelectedSeller(prev => ({ ...prev, sellerStatus: "Rejected" }));
      
      // Refresh list and stats
      fetchOnboardingData();
      fetchCountOfApplicants();
      fetchPendingApplicants();
      countOfApprovedApplicants();
    } catch (error) {
      console.log(error);
      message.error("An error occurred during rejection");
    }
  };

  const fetchOnboardingData = async() => {
    try{
      const res = await fetch("/api/seller/get-all", {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
      })
      const data = await res.json();
      if(data.success == false){
        message.error(data.errMessage);
      }
      console.log(data);
      setOnboardingData(data);
    }
    catch(error){
      console.log(error);
    }
  }

  const columns = [
    {
      title: "Store Info",
      dataIndex: "storeName",
      key: "storeName",
      render: (text, record) => (
        <div>
          <div className="font-bold text-gray-800">{text}</div>
          <div className="text-xs text-gray-500">{record.storeCategory}</div>
        </div>
      ),
    },
    {
      title: "Seller Details",
      dataIndex: "sellerName",
      key: "sellerName",
      render: (text, record) => (
        <div>
          <div className="font-medium text-gray-700">{text}</div>
          <div className="text-xs text-gray-400">{record.email}</div>
        </div>
      ),
    },
    {
      title: "Contact",
      dataIndex: "mobileNumber",
      key: "mobileNumber",
    },
    {
      title: "Applied Date",
      dataIndex: "createdAt",
      key: "createdAt", 
      render: (createdAt) => {
        return new Date(createdAt).toLocaleDateString();
      }
    },
    {
      title: "Status",
      dataIndex: "sellerStatus",
      key: "sellerStatus",
      render: (sellerStatus) => {
        let color = "blue";
        let icon = <ClockCircleOutlined />;
        if (sellerStatus === "Approved") {
          color = "success";
          icon = <CheckCircleOutlined />;
        } else if (sellerStatus === "Rejected") {
          color = "error";
          icon = <CloseCircleOutlined />;
        } else if (sellerStatus === "Under Review") {
          color = "warning";
          icon = <ClockCircleOutlined />;
        }
        return (
          <Tag icon={icon} color={color}>
            {sellerStatus?.toUpperCase()}
          </Tag>
        );
      },
    },
    {
      title: "Actions",
      key: "action",
      render: (_, record) => (
        <Space size="middle">
          <Button
            type="primary"
            ghost
            icon={<EyeOutlined />}
            size="small"
            title="View Details"
            onClick={(e) => {
              e.stopPropagation();
              handleView(record);
            }}
          />
          <Button
            className="border-green-500 text-green-500 hover:text-green-600 hover:border-green-600"
            icon={<CheckCircleOutlined />}
            size="small"
            title="Approve"
            onClick={(e) => {
              e.stopPropagation();
              ApproveOnboardingRecord(record.seller_id);
            }}
            disabled={record.sellerStatus === "Approved" || record.sellerStatus === "Rejected"}
          />
          <Button
            danger
            icon={<CloseCircleOutlined />}
            size="small"
            title="Reject"
            onClick={(e) => {
              e.stopPropagation();
              RejectOnboardingRecord(record.seller_id);
            }}
            disabled={record.sellerStatus === "Approved" || record.sellerStatus === "Rejected"}
          />
        </Space>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      {/* Stats Overview */}
      <Row gutter={[16, 16]}>
        <Col xs={24} sm={12} lg={6}>
          <Card className="shadow-sm border-0 font-semibold">
            <Statistic
              title="Total Applications"
              value={countOfApplicants || 0}
              prefix={<Users className="w-4 h-4 mr-2 text-blue-500" />}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card className="shadow-sm border-0 font-semibold">
            <Statistic
              title="Pending Approval"
              value={countOfPendingApplicants || 0}
              valueStyle={{ color: "#faad14" }}
              prefix={<AlertCircle className="w-4 h-4 mr-2" />}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card className="shadow-sm border-0 font-semibold">
            <Statistic
              title="Active Sellers"
              value={countOfApprovedApplicant || 0}
              valueStyle={{ color: "#3f8600" }}
              prefix={<Store className="w-4 h-4 mr-2" />}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card className="shadow-sm border-0 font-semibold">
            <Statistic
              title="Identity Verified"
              value="94%"
              prefix={<ShieldCheck className="w-4 h-4 mr-2 text-indigo-500" />}
            />
          </Card>
        </Col>
      </Row>

      {/* Applications Table */}
      <Card className="shadow-sm border-0" title="Seller Onboarding Requests">
        <Table
          dataSource={onboardingData}
          columns={columns}
          pagination={{ pageSize: 5 }}
          className="ant-table-custom cursor-pointer"
          onRow={(record) => ({
            onClick: () => handleView(record),
          })}
        />
      </Card>

      {/* Detail Modal */}
      <Modal
        title={
          <div className="flex items-center gap-2 text-lg">
            <Store className="w-5 h-5 text-amber-500" />
            <span>Seller Application Detail</span>
          </div>
        }
        open={isModalOpen}
        onCancel={() => setIsModalOpen(false)}
        footer={[
          <Button key="close" onClick={() => setIsModalOpen(false)}>
            Close
          </Button>,
          <Button 
            key="reject" 
            danger 
            icon={<CloseCircleOutlined />}  
            onClick={() => RejectOnboardingRecord(selectedSeller.seller_id)}
            disabled={selectedSeller?.sellerStatus === "Approved" || selectedSeller?.sellerStatus === "Rejected"}
          >
            Reject Application
          </Button>,
          <Button
            key="approve"
            type="primary"
            className="!bg-green-500 !border-none hover:!bg-green-500 hover:!opacity-80"
            icon={<CheckCircleOutlined />}
            onClick={() => ApproveOnboardingRecord(selectedSeller.seller_id)}
            disabled={selectedSeller?.sellerStatus === "Approved" || selectedSeller?.sellerStatus === "Rejected"}
          >
            Approve Seller
          </Button>
        ]}
        width={800}
      >
        {selectedSeller && (
          <div className="py-2">
            <div className="flex justify-between items-start mb-6">
              <div>
                <h2 className="text-2xl font-bold text-gray-800">
                  {selectedSeller.storeName}
                </h2>
                <Tag color="blue" className="mt-1">
                  {selectedSeller.storeCategory}
                </Tag>
              </div>
              <Tag
                color={
                  selectedSeller.sellerStatus === "Approved"
                    ? "success"
                    : selectedSeller.sellerStatus === "Rejected"
                    ? "error"
                    : "processing"
                }
                className="px-4 font-semibold py-1 text-sm uppercase"
              >
                {selectedSeller.sellerStatus}
              </Tag>
            </div>

            <Descriptions
              bordered
              column={{ xxl: 2, xl: 2, lg: 2, md: 1, sm: 1, xs: 1 }}
              size="small"
            >
              <Descriptions.Item
                label={
                  <span className="flex font-semibold items-center gap-2">
                    <UserOutlined /> Seller Name
                  </span>
                }
              >
                {selectedSeller.storeName}
              </Descriptions.Item>
              <Descriptions.Item
                label={
                  <span className="flex font-semibold items-center gap-2">
                    <MailOutlined /> Email
                  </span>
                }
              >
                {selectedSeller.email}
              </Descriptions.Item>
              <Descriptions.Item
                label={
                  <span className="flex font-semibold items-center gap-2">
                    <PhoneOutlined /> Mobile
                  </span>
                }
              >
                {selectedSeller.mobileNumber}
              </Descriptions.Item>
              <Descriptions.Item
                label={
                  <span className="flex font-semibold items-center gap-2">
                    <ClockCircleOutlined /> Applied Date
                  </span>
                }
              >
                {new Date(selectedSeller.createdAt).toLocaleDateString()}
              </Descriptions.Item>
            </Descriptions>

            <Divider orientation="left" className="text-gray-400 text-[10px] uppercase tracking-widest mt-8">
              TAX & IDENTIFICATION
            </Divider>

            <Card size="small" className="bg-gray-50/50 border-gray-100">
              <Row gutter={24} align="middle">
                <Col span={14}>
                  <div className="space-y-4">
                    {selectedSeller.hasGst ? (
                      <div className="flex items-start gap-4">
                        <div className="w-10 h-10 rounded-full bg-amber-100 flex items-center justify-center flex-shrink-0">
                          <SafetyCertificateOutlined className="text-amber-600 text-lg" />
                        </div>
                        <div>
                          <div className="text-[10px] text-gray-400 uppercase font-bold tracking-tight">GSTIN Number</div>
                          <div className="text-lg font-mono font-bold text-gray-800">{selectedSeller.gstNumber}</div>
                          <div className="text-[10px] text-gray-400 mt-2 font-bold uppercase tracking-tight">Secondary ID (PAN)</div>
                          <div className="text-xs font-mono text-gray-600">{selectedSeller.panNumber || "Not Available"}</div>
                        </div>
                      </div>
                    ) : (
                      <div className="flex items-start gap-4">
                        <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0">
                          <CreditCard className="text-blue-600 w-5 h-5" />
                        </div>
                        <div>
                          <div className="text-[13px] text-gray-400 uppercase font-semibold tracking-tight">PAN Number (No GST)</div>
                          <div className="text-lg font-mono font-bold text-gray-800">{selectedSeller.panNumber}</div>
                        </div>
                      </div>
                    )}
                  </div>
                </Col>
                <Col span={10}>
                  <div className="border-l pl-6 py-2">
                    <div className="text-[12px] text-gray-400 uppercase font-semibold tracking-tight mb-3">
                      {selectedSeller.hasGst ? "GST Certificate" : "PAN Card Document"}
                    </div>
                    <div className="relative group overflow-hidden rounded-xl border-2 border-white shadow-md inline-block">
                        {selectedSeller.docType === "image" ? (
                          <Image
                            width={120}
                            height={80}
                            className="object-cover cursor-zoom-in"
                            src={selectedSeller.taxDocument}
                          />
                        ) : (
                          <div 
                            className="w-[120px] h-[80px] bg-amber-50 flex flex-col items-center justify-center cursor-pointer hover:bg-amber-100 transition-all"
                            onClick={() => window.open(selectedSeller.taxDocument, "_blank")}
                          >
                            <FileTextOutlined className="text-3xl text-amber-500 mb-1" />
                            <span className="text-[10px] font-semibold text-amber-600 ">View PDF</span>
                          </div>
                        )}
                        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center pointer-events-none">
                            <EyeOutlined className="text-white text-lg" />
                        </div>
                    </div>
                  </div>
                </Col>
              </Row>
            </Card>

            <Divider orientation="left" className="text-gray-400 text-[10px] uppercase tracking-widest mt-8">
              PICKUP & LOGISTICS
            </Divider>

            <Descriptions bordered size="small" column={1}>
              <Descriptions.Item
                label={
                  <span className="flex items-center gap-2 font-medium">
                    <EnvironmentOutlined className="text-rose-500" /> Pickup Address
                  </span>
                }
              >
                <div className="text-small">{selectedSeller.pickupAddress}</div>
              </Descriptions.Item>
              <Descriptions.Item
                label={
                  <span className="flex items-center gap-2 font-medium">
                    <Truck className="w-4 h-4 text-blue-500" /> Shipping
                  </span>
                }
              >
                <Tag color="cyan">{selectedSeller.shippingPreference}</Tag>
              </Descriptions.Item>
            </Descriptions>

            <Divider orientation="left" className="text-gray-400 text-[10px] uppercase tracking-widest mt-8">
              BANKING DETAILS
            </Divider>

            <Descriptions bordered size="small" column={2}>
              <Descriptions.Item
                label={
                  <span className="flex items-center gap-2 font-medium">
                    <BankOutlined className="text-indigo-500" /> Bank Name
                  </span>
                }
              >
                <span className="font-bold">{selectedSeller.bankName}</span>
              </Descriptions.Item>
              <Descriptions.Item label="IFSC Code">
                <code>{selectedSeller.ifscCode}</code>
              </Descriptions.Item>
              <Descriptions.Item
                label={
                  <span className="flex items-center gap-2 font-medium">
                    <CreditCard className="w-4 h-4 text-emerald-500" /> Account Number
                  </span>
                }
                span={2}
              >
                <span className="font-mono tracking-wider">{selectedSeller.accountNumber}</span>
              </Descriptions.Item>
            </Descriptions>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default AdminSellerOnboarding;
