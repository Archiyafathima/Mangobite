import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Store,
  Mail,
  Lock,
  User,
  ShoppingBag,
  Sparkles,
  ArrowRight,
  Briefcase,
  Globe,
  MapPin,
  CheckCircle2,
  Phone,
  ShieldCheck,
  CreditCard,
  Truck,
  Building2,
  Upload,
  X,
  FileText,
} from "lucide-react";
import { message } from "antd";

const SellerOnboarding = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [subStep, setSubStep] = useState(1); // 1: Email, 2: Email OTP, 3: Details & Mobile, 4: Mobile OTP
  const [loading, setLoading] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isVerified, setIsVerified] = useState({ email: false, phone: false });

  const [otp, setOtp] = useState("");
  const [otpMobile, setOtpMobile] = useState("");

  const [uploaded, setUploaded] = useState(false);

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    mobileNumber: "",
    password: "",
    hasGst: true,
    gstNumber: "",
    panNumber: "",
    storeName: "",
    storeCategory: "Electronics",
    pickupAddress: "",
    shippingPreference: "HomeMart_Logistics",
    bankName: "",
    accountNumber: "",
    ifscCode: "",
    taxDocument: null,
  });

  console.log(" formData : ", formData);

  // Parallax background effect
  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth - 0.5) * 20,
        y: (e.clientY / window.innerHeight - 0.5) * 20,
      });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  useEffect(() => {
    console.log("formData.taxDocument : ", formData.taxDocument);
    if(formData.taxDocument && !uploaded){
      handleFileUpload(formData.taxDocument);
    }
  }, [formData.taxDocument]);

  const handleFileUpload = async(file) => {
      try{

        console.log(" file : ", file);
        if (file.size > 5 * 1024 * 1024) {
          message.error("File size must be less than 5MB");
          return;
        }
        const formData = new FormData();
        formData.append("file", file);  
        const res = await fetch("/api/seller/upload",{
          method:"POST",
          body: formData,
        })
        const data = await res.json();
        if(data.success == false){
          console.log(data.errMessage);
          return;
        }
        console.log("data" ,  data);
        message.success(`${file.name} uploaded successfully!`);
        setFormData((prev) => ({
          ...prev,
          taxDocument: data.url
        }));
        return data;
      }catch(err){
        console.log(err);
      }
  }



  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    console.log(" file : ", file)
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        message.error("File size must be less than 5MB");
        return;
      }
      setFormData({ ...formData, taxDocument: file });
      
    }
  };

  const removeFile = () => {
    setFormData({ ...formData, taxDocument: null });
    message.info("Document removed.");
  };

  const sendEmailOtp = async () => {
    try {
      setLoading(true);
      const res = await fetch("/api/seller/send-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: formData.email }),
      });
      const data = await res.json();
      console.log("data : ", data);
      setLoading(false);
      if (data.success === false) {
        message.error(data.errMessage || "Failed to send OTP");
        return false;
      }
      message.success(data.message);
      return true;
    } catch (error) {
      setLoading(false);
      console.error(error);
      message.error("Error sending email OTP");
      return false;
    }
  };

  const sendMobileOtp = async () => {
    try {
      setLoading(true);
      const res = await fetch("/api/seller/send-mobile-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ mobileNumber: formData.mobileNumber }),
      });
      const data = await res.json();
      setLoading(false);
      if (data.success === false) {
        message.error(data.errMessage || "Failed to send OTP");
        return false;
      }
      message.success("OTP sent to your mobile!");
      return true;
    } catch (error) {
      setLoading(false);
      console.error(error);
      message.error("Error sending mobile OTP");
      return false;
    }
  };

  const nextStep = async () => {
    if (step === 1) {
      if (subStep === 1) {
        if (!formData.email) {
          message.error("Please enter your email address first");
          return;
        }
        const success = await sendEmailOtp();
        if (success) setSubStep(2);
      } else if (subStep === 2) {
        if (!isVerified.email) {
          message.error("Please verify your Email OTP");
          return;
        }
      } else if (subStep === 3) {
        if (!formData.mobileNumber) {
          message.error("Please provide your mobile number");
          return;
        }
        // const success = await sendMobileOtp();
        // if (success) setSubStep(4);
        setSubStep(4);
      } else if (subStep === 4) {
        if (!isVerified.phone) {
          message.error("Please verify your Mobile OTP");
          return;
        }
        setSubStep(1);
      }
    } else if (step === 2) {
      if (formData.hasGst && !formData.gstNumber) {
        message.error("Please enter your GSTIN to proceed");
        return;
      }
      if (!formData.hasGst && !formData.panNumber) {
        message.error("Please enter your PAN to proceed");
        return;
      }
      setStep(step + 1);
    } else {
      setStep(step + 1);
    }
  };

  const prevStep = () => {
    if (step === 1 && subStep > 1) {
      setSubStep(subStep - 1);
    } else {
      setStep(step - 1);
    }
  };

  const simulateVerification = (type) => {
    setLoading(true);
    setTimeout(() => {
      setIsVerified({ ...isVerified, [type]: true });
      message.success(`${type.charAt(0).toUpperCase() + type.slice(1)} verified successfully!`);
      setLoading(false);
      // Automatically advance to the next part after successful verification
      if (type === 'email') setSubStep(3);
      if (type === 'phone') {
        setStep(2);
        setSubStep(1);
      }
    }, 1200);
  };

  const verifyOtp = async () => {
    try {
      if (!otp) {
        message.error("Please enter the OTP first");
        return;
      }
      setLoading(true);
      const res = await fetch("/api/seller/verify-otp", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: formData.email,
          otp: otp,
        }),
      });
      const data = await res.json();
      setLoading(false);
      if (data.success === false) {
        setLoading(false);
        message.error(data.errMessage || "Email verification failed");
        return;
      }
      setIsVerified((prev) => ({ ...prev, email: true }));
      message.success("Email verified successfully!");
      setSubStep(3);
    } catch (err) {
      setLoading(false);
      console.log(err);
      message.error("An error occurred during email verification");
    }
  };

  const verifyMobile = async () => {
    try {
      if (!otpMobile) {
        message.error("Please enter the OTP first");
        return;
      }
      setLoading(true);
      const res = await fetch("/api/seller/verify-mobile", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          mobileNumber: formData.mobileNumber,
          otp: otpMobile,
        }),
      });
      const data = await res.json();
      setLoading(false);

      if (data.success === false) {
        message.error(data.errMessage || "Mobile verification failed");
        return;
      }

      setIsVerified((prev) => ({ ...prev, phone: true }));
      message.success("Mobile verified successfully!");
      setStep(2);
      setSubStep(1);
    } catch (err) {
      setLoading(false);
      console.log(err);
      message.error("An error occurred during mobile verification");
    }
  };

  const handleSubmit = async (e) => {
    try{
      e.preventDefault();
      setLoading(true);
      const res = await fetch("/api/seller/create/seller-account",{
        method:"POST",
        headers:{
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      })
      const data = await res.json();
      if(data.success == false){
        setLoading(false);
        console.log(data.errMessage);
        message.error(data.errMessage);
        return;
      } 
      setLoading(false);
      console.log("data" ,  data);
      message.success("Your account is under review. Please wait for admin approval.");
      navigate("/login");
      return data;
    }catch(err){
      setLoading(false);
      console.log(err);
    }


    // setTimeout(() => {
    //   message.success("Store Launch Successful! Welcome to Home Mart.");
    //   navigate("/login");
    //   setLoading(false);
    // }, 2000);
  };

  const isStepValid = () => {
    if (step === 1) {
      if (subStep === 1) return !!formData.email;
      if (subStep === 2) return isVerified.email;
      if (subStep === 3) return !!formData.mobileNumber;
      if (subStep === 4) return isVerified.phone;
    }
    if (step === 2) return (formData.hasGst ? !!formData.gstNumber : !!formData.panNumber) && !!formData.taxDocument;
    if (step === 3) return !!formData.storeName;
    if (step === 4) return !!formData.pickupAddress;
    if (step === 5) return !!formData.bankName && !!formData.accountNumber && !!formData.ifscCode;
    return false;
  };

  return (
    <div className="min-h-screen flex relative overflow-hidden bg-[#0a0a0a]">
      <style>{`
        @keyframes fade-in-up {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in-up {
          animation: fade-in-up 0.5s ease-out forwards;
        }
        .glass-morphism {
          background: rgba(255, 255, 255, 0.03);
          backdrop-filter: blur(20px);
          border: 1px solid rgba(255, 255, 255, 0.1);
        }
        .step-transition {
          transition: all 0.5s cubic-bezier(0.4, 0, 0.2, 1);
        }
      `}</style>

      {/* Hero Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#1a1a1a] via-[#0a0a0a] to-[#000000]"></div>
      
      {/* Glowing Orbs */}
      <div
        className="absolute top-20 left-20 w-[600px] h-[600px] rounded-full opacity-20 pointer-events-none"
        style={{
          background: "radial-gradient(circle, rgba(212,175,55,0.4) 0%, transparent 70%)",
          transform: `translate(${mousePosition.x * 0.5}px, ${mousePosition.y * 0.5}px)`,
        }}
      ></div>

      <div className="relative z-10 w-full flex items-center justify-center p-6 lg:p-12">
        <div className="w-full max-w-5xl grid lg:grid-cols-5 gap-0 glass-morphism rounded-[2.5rem] overflow-hidden shadow-[0_40px_100px_rgba(0,0,0,0.6)]">
          
          {/* Left Panel - Branding & Steps */}
          <div className="lg:col-span-2 bg-gradient-to-br from-amber-500/10 to-transparent p-10 border-r border-white/5">
            <div className="flex items-center gap-3 mb-12">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-500 to-yellow-600 flex items-center justify-center shadow-lg">
                <Store className="w-6 h-6 text-white" />
              </div>
              <h2 className="text-2xl font-bold tracking-tight text-white">
                Seller<span className="text-amber-500">Hub</span>
              </h2>
            </div>

            <div className="space-y-10">
              <div className="space-y-6">
                {[ 
                  { step: 1, label: "Seller Account Creation", icon: User },
                  { step: 2, label: "Verify Tax details", icon: ShieldCheck },
                  { step: 3, label: "Store name", icon: Store },
                  { step: 4, label: "Shipping & Pickup", icon: Truck },
                  { step: 5, label: "Bank details", icon: CreditCard }
                ].map((s, i) => (
                  <div key={i} className={`flex items-center gap-4 transition-all duration-300 ${step >= s.step ? "opacity-100" : "opacity-30"}`}>
                    <div className={`w-9 h-9 rounded-full flex items-center justify-center border-2 transition-colors duration-500 ${
                      step >= s.step ? "border-amber-500 bg-amber-500 text-black shadow-[0_0_15px_rgba(212,175,55,0.4)]" : "border-white/20 text-white"
                    }`}>
                      <s.icon className="w-4 h-4" />
                    </div>
                    <span className={`text-sm font-semibold tracking-wide ${step >= s.step ? "text-amber-400" : "text-white/40"}`}>
                      {s.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Panel - Form Interface */}
          <div className="lg:col-span-3 p-10 lg:p-14 bg-[#0f0f0f]/50 relative overflow-y-auto max-h-[85vh]">
            <form onSubmit={step === 5 ? handleSubmit : (e) => e.preventDefault()} className="space-y-8 h-full flex flex-col">
              
              {/* Step 1: Account Creation & Verification */}
              {step === 1 && (
                <div className="space-y-6 animate-fade-in-up">
                  {subStep === 1 && (
                    <>
                      <div>
                        <h3 className="text-3xl font-bold text-white mb-2">Account Creation</h3>
                        <p className="text-gray-400">Enter your business email address.</p>
                      </div>
                      <div className="relative group">
                        <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within:text-amber-400" />
                        <input type="email" name="email" value={formData.email} placeholder="Email Address" onChange={handleChange} autoComplete="off" className="w-full pl-12 pr-4 py-4 bg-white/5 border border-white/10 rounded-xl text-white outline-none focus:border-amber-500/50 transition-all" />
                      </div>
                    </>
                  )}

                  {subStep === 2 && (
                    <>
                      <div>
                        <h3 className="text-3xl font-bold text-white mb-2">Verify Email</h3>
                        <p className="text-gray-400">We've sent a code to {formData.email}</p>
                      </div>
                      <div className="p-6 rounded-2xl bg-white/5 border border-white/10 space-y-4">
                        <div className="flex justify-between items-center mb-2">
                          <span className="text-sm font-medium text-amber-500/60 uppercase tracking-widest">Verification Code</span>
                          {isVerified.email && <span className="text-emerald-400 flex items-center gap-1 text-sm font-bold"><CheckCircle2 className="w-4 h-4"/> Verified</span>}
                        </div>
                        {!isVerified.email && (
                          <div className="space-y-4">
                            <input type="text" value={otp} autoComplete="one-time-code" onChange={(e) => setOtp(e.target.value)} placeholder="0 0 0 0 0 0" className="w-full py-4 bg-black/40 border border-white/10 rounded-xl text-center text-white tracking-[1em] text-xl font-bold outline-none focus:border-amber-500/50" />
                            <button onClick={verifyOtp} disabled={loading} className="w-full py-3 bg-amber-500/10 text-amber-500 font-bold rounded-lg border border-amber-500/30 hover:bg-amber-500 hover:text-black transition-all uppercase text-xs tracking-widest">Verify & Continue</button>
                          </div>
                        )}
                      </div>
                    </>
                  )}

                  {subStep === 3 && (
                    <>
                      <div>
                        <h3 className="text-3xl font-bold text-white mb-2">Mobile Registration</h3>
                        <p className="text-gray-400">Provide your mobile number for verification.</p>
                      </div>
                      <div className="space-y-4">
                        <div className="relative group">
                          <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within:text-amber-400" />
                          <input type="tel" name="mobileNumber" value={formData.mobileNumber} placeholder="Mobile Number" onChange={handleChange} autoComplete="off" className="w-full pl-12 pr-4 py-4 bg-white/5 border border-white/10 rounded-xl text-white outline-none focus:border-amber-500/50 transition-all" />
                        </div>
                      </div>
                    </>
                  )}

                  {subStep === 4 && (
                    <>
                      <div>
                        <h3 className="text-3xl font-bold text-white mb-2">Verify Mobile</h3>
                        <p className="text-gray-400">We've sent a code to +{formData.mobileNumber}</p>
                      </div>
                      <div className="p-6 rounded-2xl bg-white/5 border border-white/10 space-y-4">
                        <div className="flex justify-between items-center mb-2">
                          <span className="text-sm font-medium text-amber-500/60 uppercase tracking-widest">Mobile OTP</span>
                          {isVerified.phone && <span className="text-emerald-400 flex items-center gap-1 text-sm font-bold"><CheckCircle2 className="w-4 h-4"/> Verified</span>}
                        </div>
                        {!isVerified.phone && (
                          <div className="space-y-4">
                            <input type="text" value={otpMobile} autoComplete="one-time-code" onChange={(e) => setOtpMobile(e.target.value)} placeholder="0 0 0 0" className="w-full py-4 bg-black/40 border border-white/10 rounded-xl text-center text-white tracking-[1em] text-xl font-bold outline-none focus:border-amber-500/50" />
                            <button onClick={() => simulateVerification('phone')} disabled={loading} className="w-full py-3 bg-amber-500/10 text-amber-500 font-bold rounded-lg border border-amber-500/30 hover:bg-amber-500 hover:text-black transition-all uppercase text-xs tracking-widest">Verify & Launch</button>
                          </div>
                        )}
                      </div>
                    </>
                  )}
                </div>
              )}

              {/* Step 2: Tax Details */}
              {step === 2 && (
                <div className="space-y-8 animate-fade-in-up">
                  <div className="space-y-2">
                    <h3 className="text-3xl font-bold text-white tracking-tight">Tax Registration</h3>
                    <p className="text-gray-400 text-lg">Let's get your business legally set up.</p>
                  </div>

                  {/* Chat-like Interaction */}
                  <div className="space-y-6">
                    <div className="flex gap-4 items-start">
                      <div className="w-10 h-10 rounded-full bg-amber-500/20 flex items-center justify-center flex-shrink-0 border border-amber-500/30">
                        <Sparkles className="w-5 h-5 text-amber-500" />
                      </div>
                      <div className="bg-white/5 border border-white/10 p-4 rounded-2xl rounded-tl-none max-w-[80%]">
                        <p className="text-white">Do you have a GSTIN for your business?</p>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-3 pl-14">
                      <button
                        type="button"
                        onClick={() => setFormData({ ...formData, hasGst: true })}
                        className={`px-6 py-3 rounded-xl font-bold transition-all border-2 ${
                          formData.hasGst 
                            ? "bg-amber-500 border-amber-500 text-black shadow-lg shadow-amber-500/20" 
                            : "bg-white/5 border-white/10 text-white hover:bg-white/10"
                        }`}
                      >
                        Yes, I have GST
                      </button>
                      <button
                        type="button"
                        onClick={() => setFormData({ ...formData, hasGst: false })}
                        className={`px-6 py-3 rounded-xl font-bold transition-all border-2 ${
                          !formData.hasGst 
                            ? "bg-amber-500 border-amber-500 text-black shadow-lg shadow-amber-500/20" 
                            : "bg-white/5 border-white/10 text-white hover:bg-white/10"
                        }`}
                      >
                        No, I'll use PAN
                      </button>
                    </div>

                    {/* Conditional Input */}
                    <div className="pt-4 space-y-4">
                      {formData.hasGst ? (
                        <div className="space-y-4 animate-fade-in-up">
                          <div className="relative group">
                            <ShieldCheck className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within:text-amber-400" />
                            <input
                              type="text"
                              name="gstNumber"
                              value={formData.gstNumber}
                              placeholder="Enter 15-digit GSTIN"
                              onChange={handleChange}
                              className="w-full pl-12 pr-4 py-4 bg-white/5 border border-white/10 rounded-xl text-white outline-none focus:border-amber-500/50 focus:bg-white/[0.07] transition-all"
                            />
                          </div>
                          <div className="p-4 bg-amber-500/10 border border-amber-500/20 rounded-xl flex gap-3">
                            <div className="w-5 h-5 rounded-full bg-amber-500 flex-shrink-0 flex items-center justify-center text-[10px] font-bold text-black">!</div>
                            <p className="text-xs text-amber-200/70 leading-relaxed uppercase italic tracking-wider">
                              Ensure your GSTIN matches your legal business name exactly for faster approval.
                            </p>
                          </div>
                        </div>
                      ) : (
                        <div className="space-y-4 animate-fade-in-up">
                          <div className="relative group">
                            <CreditCard className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within:text-amber-400" />
                            <input
                              type="text"
                              name="panNumber"
                              value={formData.panNumber}
                              placeholder="Enter 10-digit PAN"
                              onChange={handleChange}
                              className="w-full pl-12 pr-4 py-4 bg-white/5 border border-white/10 rounded-xl text-white outline-none focus:border-amber-500/50 focus:bg-white/[0.07] transition-all"
                            />
                          </div>
                          <div className="p-4 bg-blue-500/10 border border-blue-500/20 rounded-xl flex gap-3">
                            <div className="w-5 h-5 rounded-full bg-blue-500 flex-shrink-0 flex items-center justify-center text-[10px] font-bold text-white">i</div>
                            <p className="text-xs text-blue-200/70 leading-relaxed uppercase italic tracking-wider">
                              Selling without GST is allowed only for certain categories under Government rules.
                            </p>
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Document Upload Component */}
                    <div className="pt-4 space-y-4">
                      <div className="flex items-center justify-between mb-2">
                        <label className="text-white font-semibold">
                          Upload {formData.hasGst ? "GST Certificate" : "PAN Card"}
                        </label>
                        <span className="text-[10px] text-gray-500 uppercase tracking-widest font-bold">PDF, JPG, PNG (Max 5MB)</span>
                      </div>

                      {formData.taxDocument ? (
                        <div className="p-5 rounded-2xl bg-amber-500/5 border border-amber-500/20 flex items-center justify-between group animate-fade-in-up">
                          <div className="flex items-center gap-4">
                            <div className="w-12 h-12 rounded-xl bg-amber-500/10 flex items-center justify-center border border-amber-500/20">
                              <FileText className="w-6 h-6 text-amber-500" />
                            </div>
                            <div>
                              <p className="text-white font-bold text-sm truncate max-w-[200px]">{formData.taxDocument.name}</p>
                              <p className="text-xs text-gray-400">{(formData.taxDocument.size / 1024).toFixed(1)} KB</p>
                            </div>
                          </div>
                          <button
                            type="button"
                            onClick={removeFile}
                            className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:bg-rose-500/10 hover:text-rose-500 transition-all border border-transparent hover:border-rose-500/20"
                          >
                            <X className="w-5 h-5" />
                          </button>
                        </div>
                      ) : (
                        <div className="relative group overflow-hidden">
                          <input
                            type="file"
                            onChange={handleFileChange}
                            accept=".pdf,.jpg,.jpeg,.png"
                            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                          />
                          <div className="p-8 rounded-2xl border-2 border-dashed border-white/10 bg-white/5 group-hover:bg-white/[0.08] group-hover:border-amber-500/50 transition-all flex flex-col items-center justify-center gap-3 text-center">
                            <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-amber-500/20 transition-all">
                              <Upload className="w-6 h-6 text-gray-400 group-hover:text-amber-500" />
                            </div>
                            <div className="space-y-1">
                              <p className="text-white font-bold text-sm">Click to upload your {formData.hasGst ? "GSTIN" : "PAN"} doc</p>
                              <p className="text-xs text-gray-400 italic">Drag and drop file here</p>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              )}

              {/* Step 3: Store Details */}
              {step === 3 && (
                <div className="space-y-6 animate-fade-in-up">
                  <div>
                    <h3 className="text-3xl font-bold text-white mb-2">Global Store Front</h3>
                    <p className="text-gray-400">How should customers around the world see your brand?</p>
                  </div>
                  <div className="space-y-4">
                    <div className="relative group">
                      <Store className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within:text-amber-400" />
                      <input type="text" name="storeName" placeholder="Unique Store Name" onChange={handleChange} className="w-full pl-12 pr-4 py-4 bg-white/5 border border-white/10 rounded-xl text-white outline-none focus:border-amber-500/50 transition-all" />
                    </div>
                    <div className="relative group">
                      <Briefcase className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within:text-amber-400" />
                      <select name="storeCategory" onChange={handleChange} className="w-full pl-12 pr-4 py-4 bg-[#1a1a1a] border border-white/10 rounded-xl text-white outline-none focus:border-amber-500/50 appearance-none">
                        <option>Electronics</option>
                        <option>Luxury Fashion</option>
                        <option>Home Decor</option>
                        <option>Jewelry</option>
                      </select>
                    </div>
                  </div>
                </div>
              )}

              {/* Step 4: Shipping & Pickup */}
              {step === 4 && (
                <div className="space-y-6 animate-fade-in-up">
                  <div>
                    <h3 className="text-3xl font-bold text-white mb-2">Logistics Center</h3>
                    <p className="text-gray-400">Where should our premium couriers pick up your packages?</p>
                  </div>
                  <div className="space-y-4">
                    <div className="relative group">
                      <MapPin className="absolute left-4 top-12 w-5 h-5 text-gray-400 group-focus-within:text-amber-400" />
                      <textarea name="pickupAddress" placeholder="Full Pickup Address (Line 1, City, State, ZIP Code)" onChange={handleChange} rows="3" className="w-full pl-12 pr-4 py-4 bg-white/5 border border-white/10 rounded-xl text-white outline-none focus:border-amber-500/50 transition-all resize-none"></textarea>
                    </div>
                    <div className="relative group">
                      <Truck className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within:text-amber-400" />
                      <select name="shippingPreference" onChange={handleChange} className="w-full pl-12 pr-4 py-4 bg-[#1a1a1a] border border-white/10 rounded-xl text-white outline-none focus:border-amber-500/50 appearance-none">
                        <option>HomeMart Logistics (Fulfilled by HomeMart)</option>
                        <option>Self Shipping (Fulfilled by Merchant)</option>
                      </select>
                    </div>
                  </div>
                </div>
              )}

              {/* Step 5: Bank Details */}
              {step === 5 && (
                <div className="space-y-6 animate-fade-in-up">
                  <div>
                    <h3 className="text-3xl font-bold text-white mb-2">Revenue Dashboard</h3>
                    <p className="text-gray-400">Enter bank details to receive high-frequency sales payouts.</p>
                  </div>
                  <div className="space-y-4">
                    <div className="relative group">
                      <Building2 className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within:text-amber-400" />
                      <input type="text" name="bankName" placeholder="Bank Institution Name" onChange={handleChange} className="w-full pl-12 pr-4 py-4 bg-white/5 border border-white/10 rounded-xl text-white outline-none focus:border-amber-500/50 transition-all" />
                    </div>
                    <div className="relative group">
                      <CreditCard className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within:text-amber-400" />
                      <input type="text" name="accountNumber" placeholder="Primary Account Number" onChange={handleChange} className="w-full pl-12 pr-4 py-4 bg-white/5 border border-white/10 rounded-xl text-white outline-none focus:border-amber-500/50 transition-all" />
                    </div>
                    <div className="relative group">
                      <Globe className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within:text-amber-400" />
                      <input type="text" name="ifscCode" placeholder="International Bank Code (IFSC)" onChange={handleChange} className="w-full pl-12 pr-4 py-4 bg-white/5 border border-white/10 rounded-xl text-white outline-none focus:border-amber-500/50 transition-all" />
                    </div>
                  </div>
                </div>
              )}

              {/* Action Buttons */}
              <div className="mt-auto pt-8 flex items-center gap-4">
                {(step > 1 || subStep > 1) && (
                  <button type="button" onClick={prevStep} className="px-8 py-4 bg-white/5 text-white rounded-xl hover:bg-white/10 transition-all border border-white/10 font-bold uppercase text-xs tracking-widest">
                    Back
                  </button>
                )}
                <button
                  type={step === 5 ? "submit" : "button"}
                  onClick={step < 5 ? nextStep : undefined}
                  disabled={loading || !isStepValid()}
                  className="flex-1 bg-gradient-to-r from-amber-500 via-yellow-500 to-amber-500 text-black font-bold py-4 rounded-xl shadow-[0_10px_40px_rgba(212,175,55,0.4)] hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-2 disabled:opacity-30 disabled:cursor-not-allowed disabled:hover:scale-100 uppercase text-sm tracking-widest"
                >
                  {loading ? (
                    <div className="w-6 h-6 border-2 border-black/20 border-t-black rounded-full animate-spin"></div>
                  ) : (
                    <>
                      <span>
                        {step === 5 ? "Launch Premium Store" : 
                         step === 1 && subStep === 1 ? "Verify Email" : 
                         step === 1 && subStep === 3 ? "Verify Mobile" : "Continue"}
                      </span>
                      <ArrowRight className="w-5 h-5" />
                    </>
                  )}
                </button>
              </div>

              {/* Form Footer */}
              <div className="text-center">
                <Link to="/login" className="text-xs text-gray-500 hover:text-amber-400 transition-colors font-bold uppercase tracking-widest">
                 Exit to Merchant Login
                </Link>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SellerOnboarding;
