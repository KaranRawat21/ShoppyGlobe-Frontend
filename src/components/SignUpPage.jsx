import { useState } from "react";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { Link, useNavigate } from "react-router-dom";
import { handleRegister } from "../helperFun/userAuth";
import { useDispatch } from "react-redux";
import { setAuthInfo } from "../redux/slice/authSlice";

export default function SignUpPage() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!username || !email || !password) {
      setError("Please fill in all fields!");
      return;
    }

    setError("");
    setLoading(true);

    const response = await handleRegister(username, email, password);

    setLoading(false);

    if (!response.success) {
      setError(response.message);
      return;
    }

    dispatch(setAuthInfo(response.data))

    navigate("/products");
  };

  return (
    <div className="w-full flex justify-center items-center min-h-[90vh] bg-gray-50">
      <div className="w-[350px] bg-white shadow-xl rounded-2xl p-8 flex flex-col gap-6">
        <h1 className="text-3xl font-bold text-center text-gray-800">
          Create Account
        </h1>
        <p className="text-center text-gray-500 text-sm">
          Sign up to get started
        </p>

        <form onSubmit={handleSubmit} className="w-full flex flex-col gap-4">
          {/* Username */}
          <div>
            <label className="text-gray-700 text-sm font-medium">Username</label>
            <input
              type="text"
              onFocus={() => setError("")}
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Enter your username"
              className="mt-1 w-full border border-gray-300 p-2 rounded-lg outline-none"
            />
          </div>

          {/* Email */}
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

          {/* Password */}
          <div className="relative">
            <label className="text-gray-700 text-sm font-medium">Password</label>
            <input
              type={showPassword ? "text" : "password"}
              onFocus={() => setError("")}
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

          {/* Error */}
          {error && <p className="text-red-500 text-sm text-center">{error}</p>}

          {/* Signup Button */}
          <button
            type="submit"
            disabled={loading}
            className={`mt-3 bg-black hover:bg-gray-600 text-white font-semibold py-2 rounded-lg transition-all duration-200 ${loading ? "opacity-70 cursor-not-allowed" : ""
              }`}
          >
            {loading ? "Creating account..." : "Sign Up"}
          </button>
        </form>

        {/* Login Link */}
        <p className="text-sm text-gray-600 text-center">
          Already have an account?{" "}
          <Link to="/login" className="text-black font-medium hover:underline">
            Login
          </Link>
        </p>
      </div>
    </div>
  );
}
