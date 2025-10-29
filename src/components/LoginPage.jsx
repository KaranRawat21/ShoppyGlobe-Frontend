import React, { useEffect, useState } from "react";
import { FaEye, FaEyeSlash } from "react-icons/fa"; // 👈 using react-icons
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { loginUser } from "../redux/slice/authSlice";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState(null);
  const { error: authError, loading, authInfo } = useSelector(state => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  useEffect(() => {
    if (authInfo) navigate("/products");
  }, [authInfo, navigate]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!email || !password) {
      setError("Please fill in all fields!");
      return;
    }
    setError(null);
    dispatch(loginUser({ email, password }));
  };

  return (
    <div className="w-full flex justify-center items-center min-h-[90vh] bg-gray-50">
      <div className="w-[350px] bg-white shadow-xl rounded-2xl p-8 flex flex-col gap-6">
        <h1 className="text-3xl font-bold text-center text-gray-800">
          Welcome Back
        </h1>
        <p className="text-center text-gray-500 text-sm">
          Please login to your account
        </p>

        <form onSubmit={handleSubmit} className="w-full flex flex-col gap-4">
          {/* Email Field */}
          <div>
            <label className="text-gray-700 text-sm font-medium">Email</label>
            <input
              type="email"
              onFocus={() => setError("")}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              className="mt-1 w-full border border-gray-300 p-2 rounded-lg outline-none"
            />
          </div>

          {/* Password Field */}
          <div className="relative">
            <label className="text-gray-700 text-sm font-medium">Password</label>
            <input
              onFocus={() => setError("")}
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              className="mt-1 w-full border border-gray-300 p-2 rounded-lg outline-none pr-10"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-[38px] text-gray-500 hover:text-black"
            >
              {showPassword ? <FaEyeSlash size={20} /> : <FaEye size={20} />}
            </button>
          </div>

          {/* Error Message */}
          {(error || authError) && (
            <p className="text-red-500 text-sm text-center">{error || authError}</p>
          )}

          {/* Login Button */}
          <button
            type="submit"
            disabled={loading}
            className={`mt-3 bg-black hover:bg-gray-600 text-white font-semibold py-2 rounded-lg transition-all duration-200 ${loading ? "opacity-70 cursor-not-allowed" : ""
              }`}
          >
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>

        {/* Register Link */}
        <p className="text-sm text-gray-600 text-center">
          Don’t have an account?{" "}
          <Link
            to="/register"
            className="text-black font-medium hover:underline"
          >
            Sign Up
          </Link>
        </p>
      </div>
    </div>
  );
}
