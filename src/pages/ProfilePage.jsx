import React, { useState, useEffect, useRef } from "react";
import { useNavigate, Link } from "react-router-dom";
import {
  User,
  Mail,
  Phone,
  MapPin,
  Package,
  Heart,
  Settings,
  LogOut,
  Edit2,
  Save,
  Camera,
  ShoppingBag,
} from "lucide-react";
import toast from "react-hot-toast";
import { useDispatch, useSelector } from "react-redux";
import {
  getDownloadURL,
  getStorage,
  ref,
  uploadBytesResumable,
} from "firebase/storage";
import {
  SignoutUserFailure,
  SignoutUserStart,
  SignoutUserSuccess,
} from "../Redux/user/userSlice";
import { app } from "../Utils/firebase.js";

const ProfilePage = () => {
  const navigate = useNavigate();
  const { currentuser } = useSelector((state) => state.user);
  const dispatch = useDispatch();
  const fileInputRef = useRef(null);
  const [file, setFile] = useState(null);
  const [filePercentage, setfilePercentage] = useState(0);
  const [fileUploadError, setfileUploadError] = useState(false);
  const [user, setUser] = useState(null);
  const [editing, setEditing] = useState(false);
  const [profileImage, setProfileImage] = useState(null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    profilePic: "",
  });

  console.log(currentuser);
  console.log(file);
  console.log;
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  useEffect(() => {
    if (file) {
      handlefileUpload(file);
    }
  }, [file]);

  const handlefileUpload = (file) => {
    const storage = getStorage(app);
    const fileName = new Date().getTime() + file.name;
    const storageRef = ref(storage, fileName);
    const uploadTask = uploadBytesResumable(storageRef, file);

    uploadTask.on(
      "state_changed",
      (snapshot) => {
        const process = (snapshot.bytesTransferred / snapshot.totalBytes) * 100;
        console.log(process);
        setfilePercentage(Math.round(process));
      },
      (error) => {
        setfileUploadError(true);
      },
      () => {
        getDownloadURL(uploadTask.snapshot.ref).then((downloadurl) => {
          console.log(downloadurl);
          toast.success(" User image upload Successfully ! ");
          setFormData({ ...formData, profilePic: downloadurl });
        });
      },
    );
  };

  const handleSave = () => {
    // Update user in localStorage
    const updatedUser = { ...user, ...formData };
    localStorage.setItem("homemart_user", JSON.stringify(updatedUser));
    setUser(updatedUser);
    setEditing(false);
    toast.success("Profile updated successfully!");
  };

  const handleSignOut = async () => {
    dispatch(SignoutUserStart());
    try {
      const response = await fetch("/api/users/logout");
      const data = await response.json();
      console.log(data);
      if (data.success === false) {
        dispatch(SignoutUserFailure(data.errMessage));
      }
      dispatch(SignoutUserSuccess(data));
      navigate("/");
    } catch (err) {
      dispatch(SignoutUserFailure(err.message));
    }
  };

  const hanldeValid = async (e) => {
    if (editing == false) {
      toast.error("Enable the Edit option !");
    }
  };

  if (!currentuser) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#0a0a0a]">
        <div className="relative">
          <div className="w-16 h-16 border-4 border-amber-500/20 border-t-amber-500 rounded-full animate-spin"></div>
          <div className="absolute inset-0 w-16 h-16 border-4 border-amber-500/10 rounded-full animate-pulse"></div>
        </div>
      </div>
    );
  }

  return (
    <>
      {/* Custom CSS for fonts and animations */}
      <style>{`
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @keyframes slide-in {
          from { opacity: 0; transform: translateX(-20px); }
          to { opacity: 1; transform: translateX(0); }
        }

        .animate-fade-in {
          animation: fade-in 0.6s ease-out forwards;
        }

        .animate-slide-in {
          animation: slide-in 0.6s ease-out forwards;
        }

        .glass-morphism {
          background: rgba(26, 26, 26, 0.6);
          backdrop-filter: blur(20px);
          border: 1px solid rgba(212, 175, 55, 0.1);
        }

        .glass-morphism-light {
          background: rgba(255, 255, 255, 0.05);
          backdrop-filter: blur(20px);
          border: 1px solid rgba(212, 175, 55, 0.15);
        }
      `}</style>

      <div className="min-h-screen bg-gradient-to-br from-[#0a0a0a] via-[#1a1a1a] to-[#0f0f0f]">
        <div className="container mx-auto px-6 py-12 relative z-10">
          <div className="max-w-7xl mx-auto">
            <div className="relative mb-8 rounded-3xl overflow-hidden animate-fade-in">
              <div className="relative h-72 bg-gradient-to-br from-amber-900/40 via-yellow-900/30 to-amber-800/40">
                <img
                  src="https://images.unsplash.com/photo-1557821552-17105176677c?w=1200&q=80"
                  alt="Profile Banner"
                  className="absolute inset-0 w-full h-full object-cover opacity-20"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-transparent"></div>

                <div className="absolute top-10 right-10 w-32 h-32 bg-amber-500/10 rounded-full blur-3xl animate-pulse"></div>
                <div
                  className="absolute bottom-10 left-10 w-40 h-40 bg-yellow-500/10 rounded-full blur-3xl animate-pulse"
                  style={{ animationDelay: "1s" }}
                ></div>
              </div>

              {/* Profile Info Overlay */}
              <div className="absolute bottom-0 left-0 right-0 p-10">
                <div className="flex items-end gap-6">
                  {/* Profile Picture */}
                  <div className="relative group">
                    <div
                      className="w-40 h-40 rounded-full bg-gradient-to-br from-amber-500 to-yellow-600 
                                  p-1 shadow-[0_20px_60px_rgba(212,175,55,0.4)]"
                    >
                      <div className="w-full h-full rounded-full bg-[#1a1a1a] overflow-hidden">
                        <img
                          src={formData.profilePic || currentuser.profilePic}
                          alt="Profile"
                          className="w-full h-full object-cover"
                        />
                        {/* {profileImage ? (
                          
                        ) : (
                          <div className="w-full h-full flex items-center justify-center">
                            <User
                              className="w-20 h-20 text-amber-400"
                              strokeWidth={1.5}
                            />
                          </div>
                        )} */}
                      </div>
                    </div>

                    {/* Upload Button Overlay */}
                    <button
                      onClick={() => fileInputRef.current?.click()}
                      className="absolute inset-0 rounded-3xl bg-black/60 backdrop-blur-sm
                               flex items-center justify-center opacity-0 group-hover:opacity-100
                               transition-all duration-300 z-10"
                    >
                      <div className="text-center">
                        <Camera
                          onClick={hanldeValid}
                          className="w-8 h-8 text-white mx-auto mb-2"
                        />
                        <span
                          onClick={hanldeValid}
                          className="text-white text-sm font-semibold"
                        >
                          Change Photo
                        </span>
                      </div>
                    </button>
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/*"
                      disabled={!editing}
                      //onChange={handleImageUpload}
                      className="hidden"
                      hidden
                      onChange={(e) => setFile(e.target.files[0])}
                    />
                    <p className="font-semibold text-lg my-2">
                      {fileUploadError ? (
                        <span className="text-red-700 ">{`upload image Error(must be lessthen 2MB )`}</span>
                      ) : (
                        ""
                      )}
                    </p>
                  </div>
                  {/* Name and Details */}z
                  <div className="flex-1 pb-4">
                    <h1 className=" text-5xl font-bold text-white mb-2">
                      {currentuser.username}
                    </h1>
                    <p className="text-amber-400/80 text-lg font-elegant">
                      {currentuser.email}
                    </p>
                    <div className="flex items-center gap-4 mt-4">
                      <div className="glass-morphism-light px-4 py-2 rounded-full">
                        <span className="text-green-400 text-sm font-semibold">
                          ● Active
                        </span>
                      </div>
                      <div className="glass-morphism-light px-4 py-2 rounded-full">
                        <span className="text-amber-400 text-sm font-semibold">
                          Member since 2024
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Main Content Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
              {/* Sidebar Menu */}
              <div className="lg:col-span-1 animate-slide-in">
                <div className="glass-morphism rounded-2xl p-6 shadow-[0_20px_60px_rgba(0,0,0,0.3)]">
                  <nav className="space-y-2">
                    <button
                      className="w-full flex items-center gap-4 px-5 py-4 
                                     bg-gradient-to-r from-amber-500 to-yellow-600
                                     text-white rounded-xl font-semibold shadow-lg"
                    >
                      <User className="w-5 h-5" />
                      <span>Profile Information</span>
                    </button>
                    <Link
                      to="/orders"
                      className="w-full flex items-center gap-4 px-5 py-4 
                               text-gray-400 hover:text-white hover:bg-white/5
                               rounded-xl transition-all duration-300 font-medium"
                    >
                      <Package className="w-5 h-5" />
                      <span>My Orders</span>
                    </Link>
                    <Link
                      to="/wishlist"
                      className="w-full flex items-center gap-4 px-5 py-4 
                               text-gray-400 hover:text-white hover:bg-white/5
                               rounded-xl transition-all duration-300 font-medium"
                    >
                      <Heart className="w-5 h-5" />
                      <span>Wishlist</span>
                    </Link>
                    <Link
                      to="/settings"
                      className="w-full flex items-center gap-4 px-5 py-4 
                               text-gray-400 hover:text-white hover:bg-white/5
                               rounded-xl transition-all duration-300 font-medium"
                    >
                      <Settings className="w-5 h-5" />
                      <span>Settings</span>
                    </Link>
                    <button
                      onClick={handleSignOut}
                      className="flex items-center w-full gap-2 px-5 py-2.5 bg-red-500/10 border border-red-500/20
                           text-red-400 hover:bg-red-500/20 hover:border-red-500/30 rounded-xl 
                           transition-all duration-300 font-medium"
                    >
                      <LogOut className="w-4 h-4" />
                      Logout
                    </button>
                  </nav>
                </div>

                {/* Account Stats */}
                <div className="glass-morphism rounded-2xl p-6 mt-6 shadow-[0_20px_60px_rgba(0,0,0,0.3)]">
                  <h3 className="text-amber-400 font-semibold mb-4  text-lg">
                    Account Stats
                  </h3>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg bg-amber-500/10 flex items-center justify-center">
                          <Package className="w-5 h-5 text-amber-400" />
                        </div>
                        <span className="text-gray-400 text-sm">Orders</span>
                      </div>
                      <span className="text-white font-bold text-xl">0</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg bg-red-500/10 flex items-center justify-center">
                          <Heart className="w-5 h-5 text-red-400" />
                        </div>
                        <span className="text-gray-400 text-sm">Wishlist</span>
                      </div>
                      <span className="text-white font-bold text-xl">0</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Main Content Area */}
              <div
                className="lg:col-span-3 animate-fade-in"
                style={{ animationDelay: "0.2s", opacity: 0 }}
              >
                <div className="glass-morphism rounded-2xl p-8 shadow-[0_20px_60px_rgba(0,0,0,0.3)]">
                  {/* Header */}
                  <div className="flex items-center justify-between mb-8 pb-6 border-b border-amber-500/10">
                    <div>
                      <h2 className=" text-3xl font-bold text-white mb-1">
                        Personal Information
                      </h2>
                      <p className="text-gray-400 font-elegant">
                        Manage your account details
                      </p>
                    </div>
                    {!editing ? (
                      <button
                        onClick={() => setEditing(true)}
                        className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-amber-500 to-yellow-600
                                 text-white rounded-xl hover:shadow-[0_10px_40px_rgba(212,175,55,0.3)]
                                 transition-all duration-300 font-semibold"
                      >
                        <Edit2 className="w-4 h-4" />
                        Edit Profile
                      </button>
                    ) : (
                      <div className="flex gap-3">
                        <button
                          onClick={() => setEditing(false)}
                          className="px-6 py-3 border-2 border-gray-700 text-gray-400
                                   rounded-xl hover:bg-white/5 hover:border-gray-600
                                   transition-all duration-300 font-semibold"
                        >
                          Cancel
                        </button>
                        <button
                          onClick={handleSave}
                          className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-amber-500 to-yellow-600
                                   text-white rounded-xl hover:shadow-[0_10px_40px_rgba(212,175,55,0.3)]
                                   transition-all duration-300 font-semibold"
                        >
                          <Save className="w-4 h-4" />
                          Save Changes
                        </button>
                      </div>
                    )}
                  </div>

                  {/* Form Fields */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Full Name */}
                    <div>
                      <label className="block text-amber-400/80 text-sm font-semibold mb-3 tracking-wide">
                        Full Name
                      </label>
                      <div className="relative group">
                        <User
                          className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-600
                                       group-focus-within:text-amber-400 transition-colors duration-300"
                        />
                        <input
                          type="text"
                          name="name"
                          value={currentuser.username}
                          onChange={handleChange}
                          disabled={!editing}
                          className={`w-full pl-12 pr-4 py-4 bg-[#0f0f0f] border-2 rounded-xl
                                   text-white placeholder-gray-600 transition-all duration-300
                                   ${
                                     editing
                                       ? "border-gray-800 focus:outline-none focus:border-amber-500/50"
                                       : "border-gray-900 cursor-not-allowed opacity-60"
                                   }`}
                        />
                      </div>
                    </div>

                    {/* Email */}
                    <div>
                      <label className="block text-amber-400/80 text-sm font-semibold mb-3 tracking-wide">
                        Email Address
                      </label>
                      <div className="relative group">
                        <Mail
                          className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-600
                                       group-focus-within:text-amber-400 transition-colors duration-300"
                        />
                        <input
                          type="email"
                          name="email"
                          value={currentuser.email}
                          onChange={handleChange}
                          disabled={!editing}
                          className={`w-full pl-12 pr-4 py-4 bg-[#0f0f0f] border-2 rounded-xl
                                   text-white placeholder-gray-600 transition-all duration-300
                                   ${
                                     editing
                                       ? "border-gray-800 focus:outline-none focus:border-amber-500/50"
                                       : "border-gray-900 cursor-not-allowed opacity-60"
                                   }`}
                        />
                      </div>
                    </div>

                    {/* Phone */}
                    <div>
                      <label className="block text-amber-400/80 text-sm font-semibold mb-3 tracking-wide">
                        Phone Number
                      </label>
                      <div className="relative group">
                        <Phone
                          className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-600
                                        group-focus-within:text-amber-400 transition-colors duration-300"
                        />
                        <input
                          type="tel"
                          name="phone"
                          value={currentuser.phoneNumber}
                          onChange={handleChange}
                          disabled={!editing}
                          placeholder="Enter phone number"
                          className={`w-full pl-12 pr-4 py-4 bg-[#0f0f0f] border-2 rounded-xl
                                   text-white placeholder-gray-600 transition-all duration-300
                                   ${
                                     editing
                                       ? "border-gray-800 focus:outline-none focus:border-amber-500/50"
                                       : "border-gray-900 cursor-not-allowed opacity-60"
                                   }`}
                        />
                      </div>
                    </div>

                    {/* Address - Full Width */}
                    <div className="md:col-span-2">
                      <label className="block text-amber-400/80 text-sm font-semibold mb-3 tracking-wide">
                        Address
                      </label>
                      <div className="relative group">
                        <MapPin
                          className="absolute left-4 top-4 w-5 h-5 text-gray-600
                                         group-focus-within:text-amber-400 transition-colors duration-300"
                        />
                        <textarea
                          name="address"
                          value={currentuser.Address}
                          onChange={handleChange}
                          disabled={!editing}
                          placeholder="Enter your address"
                          rows={4}
                          className={`w-full pl-12 pr-4 py-4 bg-[#0f0f0f] border-2 rounded-xl
                                   text-white placeholder-gray-600 resize-none transition-all duration-300
                                   ${
                                     editing
                                       ? "border-gray-800 focus:outline-none focus:border-amber-500/50"
                                       : "border-gray-900 cursor-not-allowed opacity-60"
                                   }`}
                        />
                      </div>
                    </div>
                  </div>

                  {/* Additional Info Section */}
                  <div className="mt-8 pt-8 border-t border-amber-500/10">
                    <h3 className=" text-xl font-bold text-white mb-4">
                      Account Information
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div className="glass-morphism-light p-5 rounded-xl">
                        <p className="text-gray-400 text-sm mb-1">
                          Account Status
                        </p>
                        <p className="text-green-400 font-semibold text-lg">
                          ● Active
                        </p>
                      </div>
                      <div className="glass-morphism-light p-5 rounded-xl">
                        <p className="text-gray-400 text-sm mb-1">
                          Member Since
                        </p>
                        <p className="text-white font-semibold text-lg">
                          December 2024
                        </p>
                      </div>
                      <div className="glass-morphism-light p-5 rounded-xl">
                        <p className="text-gray-400 text-sm mb-1">
                          Total Spent
                        </p>
                        <p className="text-amber-400 font-semibold text-lg">
                          ₹0.00
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default ProfilePage;
