import { useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const loginUser = async () => {
    const res = await axios.post("http://localhost:5001/api/auth/login", {
      email,
      password,
    });
    alert(res.data.message);
  };

  return (
    <div className="h-screen flex items-center justify-center">
      <div className="p-6 bg-white shadow-md rounded w-96">
        <h1 className="text-2xl font-bold mb-4 text-center">Login</h1>

        <input
          className="border p-2 w-full mb-3 rounded"
          placeholder="Email"
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          className="border p-2 w-full mb-3 rounded"
          placeholder="Password"
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          onClick={loginUser}
          className="bg-blue-600 text-white p-2 w-full rounded"
        >
          Login
        </button>

        <div className="flex justify-between mt-3">
          <Link className="text-blue-700" to="/register">
            Register
          </Link>

          <Link className="text-blue-700" to="/forgot">
            Forgot Password?
          </Link>
        </div>
      </div>
    </div>
  );
}
