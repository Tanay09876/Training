import { useState } from "react";
import axios from "axios";

export default function VerifyOtp() {
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");

  const verify = async () => {
    const res = await axios.post("http://localhost:5001/api/auth/verify-otp", {
      email,
      otp,
    });
    alert(res.data.message);
  };

  return (
    <div className="h-screen flex items-center justify-center">
      <div className="p-6 bg-white shadow-md rounded w-96">
        <h1 className="text-2xl font-bold mb-4 text-center">Verify OTP</h1>

        <input
          className="border p-2 w-full mb-3 rounded"
          placeholder="Email"
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          className="border p-2 w-full mb-3 rounded"
          placeholder="Enter OTP"
          onChange={(e) => setOtp(e.target.value)}
        />

        <button
          onClick={verify}
          className="bg-green-600 text-white p-2 w-full rounded"
        >
          Verify
        </button>
      </div>
    </div>
  );
}
