import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { LogIn, UserPlus, Lock, User } from "lucide-react";

export default function Login() {

  const navigate = useNavigate();

  const [isRegister, setIsRegister] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("procurement_officer");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async () => {
    if (!username || !password) {
      setError("Please fill all fields");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const response = await axios.post(
        "http://127.0.0.1:8000/login",
        { username, password }
      );

      localStorage.setItem("token", response.data.access_token);
      localStorage.setItem("role", response.data.role);
      localStorage.setItem("username", response.data.username);

      const userRole = response.data.role;
      if (userRole === "auditor") {
        navigate("/audit");
      } else {
        navigate("/dashboard");
      }
    } catch (error) {
      console.error("Login error:", error);
      setError(
        error?.response?.data?.detail ||
        "Login Failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async () => {
    if (!username || !password) {
      setError("Please fill all fields");
      return;
    }

    setLoading(true);
    setError("");

    try {
      await axios.post(
        "http://127.0.0.1:8000/register",
        { username, password, role }
      );

      setError("");
      setIsRegister(false);
      setUsername("");
      setPassword("");
    } catch (error) {
      console.error("Register error:", error);
      setError(
        error?.response?.data?.detail ||
        "Registration Failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900">
      <div className="w-full max-w-md">
        {/* Card */}
        <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-2xl p-8 border border-gray-200 dark:border-slate-700">
          {/* Logo / Brand */}
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
              SecureProcure
            </h1>
            <p className="text-gray-600 dark:text-gray-400">
              Enterprise Procurement Portal
            </p>
          </div>

          {/* Error Alert */}
          {error && (
            <div className="mb-4 p-3 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg">
              <p className="text-sm text-red-600 dark:text-red-400">
                {error}
              </p>
            </div>
          )}

          {/* Username Input */}
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              <div className="flex items-center gap-2">
                <User size={16} />
                Username
              </div>
            </label>
            <input
              type="text"
              placeholder="Enter your username"
              className="w-full px-4 py-2 border border-gray-300 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={username}
              onChange={(e) => {
                setUsername(e.target.value);
                setError("");
              }}
              disabled={loading}
            />
          </div>

          {/* Password Input */}
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              <div className="flex items-center gap-2">
                <Lock size={16} />
                Password
              </div>
            </label>
            <input
              type="password"
              placeholder="Enter your password"
              className="w-full px-4 py-2 border border-gray-300 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                setError("");
              }}
              disabled={loading}
            />
          </div>

          {/* Role Selector */}
          {isRegister && (
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Role
              </label>
              <select
                className="w-full px-4 py-2 border border-gray-300 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={role}
                onChange={(e) => setRole(e.target.value)}
                disabled={loading}
              >
                <option value="procurement_officer">
                  Procurement Officer
                </option>
                <option value="approver">
                  Approver
                </option>
                <option value="vendor">
                  Vendor
                </option>
                <option value="auditor">
                  Auditor
                </option>
              </select>
            </div>
          )}

          {/* Submit Button */}
          <button
            onClick={isRegister ? handleRegister : handleLogin}
            disabled={loading}
            className={`w-full py-2 px-4 rounded-lg font-semibold transition-colors flex items-center justify-center gap-2 ${
              loading
                ? "bg-gray-400 text-white cursor-not-allowed"
                : "bg-gradient-to-r from-blue-600 to-blue-700 text-white hover:from-blue-700 hover:to-blue-800"
            }`}
          >
            {isRegister ? (
              <>
                <UserPlus size={18} />
                {loading ? "Registering..." : "Register"}
              </>
            ) : (
              <>
                <LogIn size={18} />
                {loading ? "Logging in..." : "Login"}
              </>
            )}
          </button>

          {/* Toggle Link */}
          <p className="text-center mt-6 text-sm text-gray-600 dark:text-gray-400">
            {isRegister
              ? "Already have an account? "
              : "Don't have an account? "}
            <button
              onClick={() => {
                setIsRegister(!isRegister);
                setError("");
                setPassword("");
              }}
              className="text-blue-600 dark:text-blue-400 hover:underline font-medium"
              disabled={loading}
            >
              {isRegister ? "Login" : "Register"}
            </button>
          </p>

          {/* Demo Credentials */}
          {!isRegister && (
            <div className="mt-6 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-800">
              <p className="text-xs font-medium text-blue-900 dark:text-blue-200 mb-2">
                Demo Credentials:
              </p>
              <p className="text-xs text-blue-800 dark:text-blue-300">
                Any username + password
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
