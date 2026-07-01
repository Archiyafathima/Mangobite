import { useState, useEffect } from "react";

import { Upload, X, Plus } from "lucide-react";

import { Form, Input, Select, InputNumber, message, Button } from "antd";

const { TextArea } = Input;

//add image upload component here it's come from coponets folder
import MainImageUoload from "../../components/MainImageUoload";
import GalleryImage from "../../components/GalleryImage";

const SellerAddproducts = () => {
  const [form] = Form.useForm();
  const [categeories, setCategories] = useState([]);
  const [mainImage, setMainImage] = useState(null);
  const [galleryImages, setGalleryImages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    productName: "",
    productDescription: "",
    productPrice: "",
    discountPrice: "",
    stockQuantity: "",
    stockStatus: "",
  });

  //fetch categories from backend (mocked here)
  const handleFetchCatagories = async (e) => {
    try {
      const res = await fetch("/api/categories", {
        method: "GET",
      });
      const data = await res.json();
      if (data.success == false) {
        console.log(data.errMessage);
        return;
      }
      console.log(data);
      setCategories(data);
    } catch (err) {
      console.log(err.message);
    }
  };

  useEffect(() => {
    handleFetchCatagories();
  }, []);

  //submit form handler
  const onFinish = async (values) => {
    if (!mainImage) {
      message.error("Please upload main image");
      return;
    }

    if (galleryImages.length === 0) {
      message.error("Please upload at least one gallery image");
      return;
    }

    const formData = new FormData();

    formData.append("name", values.name);
    formData.append("description", values.description);
    formData.append("price", values.price);
    formData.append("discountPrice", values.discountPrice || "");
    formData.append("stockQty", values.stockQty);
    formData.append("stockStatus", values.stockStatus);
    formData.append("categoryId", values.categoryId);

    formData.append("mainImage", mainImage.file);

    galleryImages.forEach((img) => {
      formData.append("galleryImages", img.file);
      console.log(img.file);
    });

    try {
      await fetch("/api/products", {
        method: "POST",
        body: formData,
      });
      message.success("Product added successfully");
      form.resetFields();
      setMainImage(null);
      setGalleryImages([]);
    } catch (err) {
      message.err("Faild to add Products");
    }
  };

  const haneleSubmit = async (values) => {
    console.log(values);
    setFormData({
      ...formData,
      productName: values.productName,
      productDescription: values.description,
      productPrice: values.price,
      discountPrice: values.discountPrice,
      stockQuantity: values.stockQuantity,
      stockStatus: values.stockStatus,
    });
    console.log(formData);
    try {
      setLoading(true);
      const res = await fetch(`/api/products/add/${values.category}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });
      const data = await res.json();
      if (data.success == false) {
        message.error(data.errMessage);
        console.log(data.errMessage);
        setLoading(false);

        return;
      }
      console.log(data);
      message.success("Product added successfully");
      form.resetFields();
      setLoading(false);
    } catch (err) {
      message.error(err.message);
      console.log(err.message);
    }
  };

  return (
    <div className="bg-white rounded-xl border shadow-sm p-6 mb-4">
      <Form form={form} layout="vertical" onFinish={haneleSubmit}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* left column */}
          <div>
            <div className="flex flex-col gap-y-2 mb-6">
              <label className="block text-sm font-semibold text-slate-700">
                Product Name <span className="text-red-500">*</span>
              </label>

              <Form.Item
                name="productName"
                rules={[
                  { required: true, message: "Please enter product name" },
                ]}
                className="mb-0"
              >
                <Input
                  placeholder="Enter product name"
                  className="rounded-lg border-slate-300 py-2 hover:border-blue-400 focus:ring-1 focus:ring-blue-100"
                />
              </Form.Item>
            </div>

            <div className="flex flex-col gap-y-2">
              <label className="block text-sm font-semibold text-slate-700">
                Description
              </label>
              <Form.Item name="description">
                <TextArea
                  rows={3}
                  className="rounded-lg border-slate-300 py-2 hover:border-amber-400 focus:ring-1 focus:ring-amber-100"
                />
              </Form.Item>
            </div>

            <div className="flex flex-col gap-y-2 mb-4">
              <label className="block text-sm font-semibold text-slate-700">
                Price
              </label>
              <Form.Item name="price" rules={[{ required: true }]}>
                <InputNumber
                  className="w-full rounded-lg border-slate-300 py-2 hover:border-amber-400 focus:ring-1 focus:ring-amber-100"
                  min={0}
                  controls={false}
                />
              </Form.Item>
            </div>

            <div className="flex flex-col gap-y-2 mb-4">
              <label className="block text-sm font-semibold text-slate-700">
                Discount Price
              </label>
              <Form.Item name="discountPrice">
                <InputNumber
                  className="w-full rounded-lg border-slate-300 py-2 hover:border-amber-400 focus:ring-1 focus:ring-amber-100 shadow-none focus:shadow-none focus-within:shadow-none"
                  min={0}
                  controls={false}
                />
              </Form.Item>
            </div>

            <h3 className="font-semibold my-4">Inventory</h3>

            <div className="flex items-center gap-4">
              <div className="flex flex-col gap-y-2 w-full">
                <label className="text-sm font-semibold text-slate-700">
                  Stock Quantity
                </label>

                <Form.Item
                  name="stockQuantity"
                  rules={[
                    { required: true, message: "Stock quantity required" },
                  ]}
                >
                  <InputNumber
                    min={0}
                    controls={false}
                    style={{ width: "100%" }}
                    className="py-2 text-sm border border-amber-300 rounded-lg
                   focus:ring-1 focus:ring-amber-200"
                    placeholder="Enter quantity"
                  />
                </Form.Item>
              </div>

              {/* STOCK STATUS */}
              <div className="flex flex-col gap-y-2 w-full">
                <label className="text-sm font-semibold text-slate-700">
                  Stock Status
                </label>

                <Form.Item
                  name="stockStatus"
                  initialValue="IN_STOCK"
                  rules={[{ required: true }]}
                >
                  <Select
                    className="w-full py-3 text-sm"
                    dropdownClassName="rounded-lg"
                  >
                    <Select.Option value="IN_STOCK">In Stock</Select.Option>
                    <Select.Option value="OUT_OF_STOCK">
                      Out of Stock
                    </Select.Option>
                    <Select.Option value="UNLIMITED">Unlimited</Select.Option>
                  </Select>
                </Form.Item>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="flex flex-col gap-y-2 w-full">
              <label className="text-sm font-semibold text-slate-700">
                Category
              </label>
              <Form.Item className="mb-2" name="category">
                <Select
                  className="tail-input w-full py-3 text-sm"
                  placeholder="Select category"
                >
                  {categeories.map((category) => (
                    <Select.Option
                      key={category.categoryId}
                      value={category.categoryId}
                    >
                      {category.categoryName}
                    </Select.Option>
                  ))}
                </Select>
              </Form.Item>
            </div>

            {/* This is come form components page  here */}

            <MainImageUoload image={mainImage} setImage={setMainImage} />

            {/* <div className="flex gap-3 mt-4 flex-wrap">
              {galleryImages.map((img, index) => (
                <div key={index} className="relative w-24 h-24 border rounded">
                  <img
                    src={URL.createObjectURL(img)}
                    className="w-full h-full object-cover"
                  />
                  <button
                    className="absolute -top-2 -right-2 bg-white rounded-full"
                    onClick={() => removeGalleryImage(index)}
                  >
                    <X size={14} />
                  </button>
                </div>
              ))}

              <label className="upload-box w-24 h-24">
                <Plus />
                <input
                  type="file"
                  multiple
                  hidden
                  onChange={handleGalleryImages}
                />
              </label>
            </div> */}

            <GalleryImage images={galleryImages} setImages={setGalleryImages} />

            <button
              type="submit"
              className="ml-auto block bg-amber-500 text-white px-5 py-2 rounded-md hover:bg-amber-600 disabled:bg-gray-300 disabled:cursor-not-allowed"
              disabled={!mainImage}
            >
              Publish Product
            </button>
          </div>
        </div>
      </Form>
    </div>
  );
};

export default SellerAddproducts;
