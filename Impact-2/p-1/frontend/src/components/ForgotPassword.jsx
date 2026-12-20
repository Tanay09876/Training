import { useState } from "react";
import axios from "axios";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");

  const sendOtp = async () => {
    const res = await axios.post("http://localhost:5001/api/auth/send-otp", {
      email,
    });
    alert(res.data.message);
  };

  return (
    <div className="h-screen flex items-center justify-center">
      <div className="p-6 bg-white shadow-md rounded w-96">
        <h1 className="text-2xl font-bold mb-4 text-center">
          Forgot Password
        </h1>

        <input
          className="border p-2 w-full mb-3 rounded"
          placeholder="Enter Email"
          onChange={(e) => setEmail(e.target.value)}
        />

        <button
          onClick={sendOtp}
          className="bg-blue-600 text-white p-2 w-full rounded"
        >
          Send OTP
        </button>
      </div>
    </div>
  );
}
