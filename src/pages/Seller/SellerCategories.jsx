import React, { useState, useEffect } from "react";

import {
  Table,
  Button,
  Modal,
  Form,
  Input,
  Upload,
  Space,
  Tooltip,
  Popconfirm,
  message,
} from "antd";

import {
  Plus,
  Search,
  Pencil,
  Trash2,
  FolderTree,
  Image as ImageIcon,
  Calendar,
  Hash,
  Filter,
  Loader2,
  ChevronRight,
} from "lucide-react";
// import { use } from "react";
// import { render } from "react-dom";
import {
  getDownloadURL,
  getStorage,
  ref,
  uploadBytesResumable,
} from "firebase/storage";
import { app } from "../../Utils/firebase.js";
import toast from "react-hot-toast";

const SellerCategories = () => {
  const [form] = Form.useForm();
  const [data, setData] = useState([]); //will hold categories data
  const [loading, setLoading] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false); //modal visibility
  const [editingId, setEditingId] = useState(null); //category id
  const [submit, setSubmit] = useState(false); //form submission state
  const [file, setFile] = useState([]);
  const [formData, setFormData] = useState({
    categoryName: "",
    categoryDesc: "",
    categoryImageUrl: "",
  });
  const [searchText, setSearchText] = useState(""); //search term

  useEffect(() => {
    loadCategories();
  }, []);

  // const handlefileUpload = (file) => {
  //   return new Promise((resolve, reject) => {
  //     const storage = getStorage(app);
  //     const fileName = new Date().getTime() + file.name;
  //     const storageRef = ref(storage, fileName);
  //     const uploadTask = uploadBytesResumable(storageRef, file);

  //     uploadTask.on(
  //       "state_changed",
  //       (snapshot) => {
  //         const progress =
  //           (snapshot.bytesTransferred / snapshot.totalBytes) * 100;
  //         //setfilePercentage(Math.round(progress));
  //       },
  //       (error) => {
  //         setfileUploadError(true);
  //         reject(error);
  //       },
  //       async () => {
  //         const downloadUrl = await getDownloadURL(uploadTask.snapshot.ref);
  //         toast.success("Image uploaded successfully");
  //         resolve(downloadUrl); // ✅ THIS IS KEY
  //       }
  //     );
  //   });
  // };


  const handleFileUpload = async(file) => {
      try{
        //console.log("file : ", file);
        const formData = new FormData();
        formData.append("file", file);  
        const res = await fetch("/api/categories/upload",{
          method:"POST",
          body: formData, 
        })
        const data = await res.json();
        if(data.success == false){
          console.log(data.errMessage);
          return;
        }
        console.log("data" ,  data);
        return data;
      }catch(err){
        console.log(err);
      }

  }


  function formatDate(dateString) {
    const date = new Date(dateString.replace(" ", "T"));
    return date.toLocaleDateString("en-GB", {
      weekday: "short",
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  }

  //fetch categories from backend (mocked here)
  const loadCategories = async () => {
    setLoading(true);
    try {
      //point this to your spring boot server
      const res = await fetch("/api/categories", {
        method: "GET",
      });
      const result = await res.json();
      console.log(result);
      setData(result);
    } catch (error) {
      message.error("Failed to load categories from database");
    } finally {
      setLoading(false);
    }
  };

  //open modal for editing and creating
  const showModal = (record = null) => {
    if (record) {
      setEditingId(record.id);
      form.setFieldsValue(record);
    } else {
      setEditingId(null);
      form.resetFields();
    }
    setIsModalOpen(true);
  };

  //2.form submission handler create/update

  const onFinish = async (values) => {
    try {
      console.log(values);
      const realFile = values.categoryImageUrl[0].originFileObj;
      //console.log(realFile);
      if (editingId) {
        message.success("Category updated successfully");
      } else {
        try {
          setLoading(true);
          setFile(realFile);
          //console.log("file : ", file);
          const imageUrl = await handleFileUpload(realFile);
          console.log("imageUrl : ", imageUrl);
         if(imageUrl == null){
          return message.error("Image upload failed");
         }
          const res = await fetch("/api/categories/add", {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              categoryName: values.categoryName,
              categoryDesc: values.categoryDesc,
              categoryImageUrl: imageUrl.url,
            }),
          });
          const data = await res.json();
          if (data.success == false) {
            setLoading(false);
            console.log(data.errMessage);
            return;
          }
          console.log(data);
        } catch (err) {
          setLoading(false);
          console.log(err.message);
        }
        setLoading(false);
        message.success("Category added successfully");
      }
      setIsModalOpen(false);
      form.resetFields();
      loadCategories(); //refresh list to get new IDs/Dates from backend
    } catch (error) {
      message.error("Failed to save category");
    } finally {
      setSubmit(false);
      setIsModalOpen(false);
      loadCategories();
    }
  };

  const columns = [
    {
      title: (
        <div className="flex items-center gap-2 text-dark-500">
          <Hash size={16} /> ID
        </div>
      ),
      dataIndex: "categoryId",
      key: "categoryId",
      width: "120px",
      render: (text) => <span className="font-mono">{text}</span>,
    },
    {
      title: (
        <div className="flex items-center gap-2 text-dark-500">
          <FolderTree size={16} className="text-dark-500 mr-2" /> Category Info
        </div>
      ),
      key: "categoryInfo",
      render: (_, record) => (
        <div className="flex items-center gap-3 py-1">
          <div className="h-10 w-10 rounded-lg bg-slate-100 border border-slate-200 overflow-hidden flex-shrink-0">
            <img
              src={record.categoryImageUrl}
              alt=""
              className="h-full w-full object-cover"
            />
          </div>
          <div className="min-w-0">
            <h4 className="text-sm font-bold text-slate-800 leading-none mb-1">
              {record.categoryName}
            </h4>
            <p
              className="text-xs text-slate-500 truncate max-w-[300px]"
              title={record.categoryDesc}
            >
              {record.categoryDesc}
            </p>
          </div>
        </div>
      ),
    },
    {
      title: (
        <div className="flex items-center gap-2 text-dark-500">
          <Calendar size={16} className="text-dark-500 mr-2" /> Created At
        </div>
      ),
      dataIndex: "createdAt",
      key: "createdAt",
      width: "180px",
      render: (createdAt) => (createdAt ? formatDate(createdAt) : "-"),
    },
    {
      title: "Action",
      key: "action",
      width: "150px",
      render: (_, record) => (
        <Space size={12}>
          <Tooltip title="Edit Category">
            <Button
              type="text"
              className="text-amber-600 hover:bg-amber-50"
              icon={<Pencil size={16} />}
              onClick={() => showModal(record)}
            />
          </Tooltip>
          <Popconfirm title="Delete Category">
            <Button
              type="text"
              onConfirm={() => message.success("Deleted")}
              className="text-red-500 hover:bg-red-50"
              icon={<Trash2 size={16} />}
              danger
            />
          </Popconfirm>
        </Space>
      ),
    },
  ];

  return (
    <div className="flex flex-col mb-4 bg-white p-6 rounded-2xl shadow-sm">
      <div className="flex justify-between items-center mb-6">
        <div className="relative w-80">
          <Input
            placeholder="Quick search categories..."
            prefix={<Search size={18} className="text-slate-400 mr-2" />}
            className="h-11 rounded-xl bg-slate-50 border-slate-200"
            onChange={(e) => setSearchText(e.target.value)}
          />
        </div>
        <div className="flex gap-3 items-center">
          {/* <Button className="h-11 rounded-xl flex items-center gap-2 border-slate-200 text-slate-600">
            <Filter size={18} /> Filters
          </Button> */}
          <Button
            type="primary"
            className="bg-amber-500 hover:bg-amber-600 border-none rounded-xl h-12 px-4 flex items-center gap-2 font-semibold shadow-lg shadow-amber-200 transition-all active:scale-95"
            onClick={showModal}
          >
            <Plus size={20} strokeWidth={2} /> Add Category
          </Button>
        </div>
      </div>
      {/* The categeories are there */}
      <div className="border border-slate-50">
        <Table
          columns={columns}
          dataSource={data.filter((item) =>
            item.categoryName.toLowerCase().includes(searchText.toLowerCase())
          )}
          loading={loading}
          rowKey="id"
          className="ant-table-custom"
          pagination={{
            pageSize: 7,
            showSizeChanger: false,
          }} // Disable pagination for this small example
          scroll={{ x: "max-content" }} // Ensures table is scrollable on smaller screen
        />
      </div>

      {/* ================= MODAL ================= */}
      <Modal
        title={editingId ? "Edit Category" : "Add New Category"}
        open={isModalOpen}
        onCancel={() => setIsModalOpen(false)}
        footer={null}
        centered
      >
        <Form form={form} layout="vertical" onFinish={onFinish}>
          <Form.Item
            name="categoryName"
            label={<span className="font-semibold">Category Name</span>}
            rules={[{ required: true, message: "Please enter category name" }]}
          >
            <Input placeholder="e.g: Electronics" className="h-11 rounded-lg" />
          </Form.Item>

          <Form.Item
            name="CategoryDesc"
            label={<span className="font-semibold">Category Description</span>}
            rules={[
              { required: true, message: "Please Enter category description" },
            ]}
          >
            <Input.TextArea
              rows={3}
              placeholder="Brief details..."
              className="rounded-lg"
            />
          </Form.Item>

          <Form.Item
            name="categoryImageUrl"
            valuePropName="fileList"
            getValueFromEvent={(e) => {
              if (!e || !e.fileList) return [];
              return e.fileList.slice(-1);
            }}
            label={<span className="font-semibold">Category Thumbnail</span>}
          >
            <Upload listType="picture" maxCount={1} beforeUpload={() => false}>
              <Button
                icon={<ImageIcon size={14} />}
                className="w-full h-11 border-dashed border-2 rounded-lg text-slate-500"
              >
                Click to Upload Thumbnail
              </Button>
            </Upload>
          </Form.Item>
          <div className="flex gap-3 mt-8">
            <button
              onClick={() => setIsModalOpen(false)}
              className="flex-1 h-11 rounded-md border border-red-300 text-red-500 font-medium"
            >
              Cancel
            </button>
            <button
              htmlType="submit"
              // onClick={handleCategorySave}
              className="bg-amber-500 text-white px-4 py-2 rounded-lg border-none flex-1 h-11 font-medium"
            >
              {editingId ? "Update Category" : "Add Category"}
            </button>
          </div>
        </Form>
      </Modal>
    </div>
  );
};

export default SellerCategories;
