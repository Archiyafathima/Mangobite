import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { message } from "antd";
import { Eye, EyeOff, Lock } from "lucide-react";

const SetPassword = () => {
  const [searchParams] = useSearchParams();
  const token = searchParams.get("token");

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    if (password !== confirmPassword) {
      message.error("Passwords do not match");
      return;
    }

    try {
      setLoading(true);

      const res = await fetch("/api/seller/set-password", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          token: token,
          password: password,
        }),
      });

      const data = await res.json();
      setLoading(false);
      if (data.success === false) {
        message.error(data.message || "Error occurred");
        return;
      }
      message.success("Password set successfully!");

    } catch (err) {
      setLoading(false);
      console.log(err);
    }
  };

  return (
    <div className="flex justify-center items-center h-screen">
      <div className="p-6 shadow-lg rounded-lg w-80">
        <h2 className="text-xl font-bold mb-4">Set Your Password</h2>

        <div className="relative mb-3 group">
          <input
            type={showPassword ? "text" : "password"}
            placeholder="New Password"
            className="border p-2 w-full pr-10 outline-none focus:border-green-500 transition-all rounded"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
          >
            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        </div>

        <div className="relative mb-4 group">
          <input
            type={showConfirmPassword ? "text" : "password"}
            placeholder="Confirm Password"
            className="border p-2 w-full pr-10 outline-none focus:border-green-500 transition-all rounded"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
          />
          <button
            type="button"
            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
          >
            {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        </div>

        <button
          onClick={handleSubmit}
          className="bg-green-500 text-white w-full p-2 rounded hover:opacity-80"
          disabled={loading}
        >
          {loading ? "Setting..." : "Set Password"}
        </button>
      </div>
    </div>
  );
};

export default SetPassword;