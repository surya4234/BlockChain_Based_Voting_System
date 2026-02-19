import React, { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Mail, Lock, Loader2, AlertCircle, ArrowLeft } from "lucide-react";

function Login() {
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleLogin = async (e) => {
  e.preventDefault();
  setError("");

  if (!formData.email || !formData.password) {
    setError("Please enter both email and password");
    return;
  }

  try {
    setLoading(true);

    const res = await axios.post(
      `${process.env.REACT_APP_API_URL}/api/auth/login`,
      formData,
      {
        withCredentials: true, 
      }
    );

    const { role, message } = res.data;

    if (!role) {
      setError(message || "Invalid server response");
      return;
    }

    // If using cookie-based auth, no need to store token in localStorage
    localStorage.setItem("role", role);

    role === "admin"
      ? navigate("/admin-dashboard")
      : navigate("/user-dashboard");

  } catch (err) {
    setError(
      err.response?.data?.message ||
      "Login failed. Check your credentials."
    );
  } finally {
    setLoading(false);
  }
};

  return (
    <div className="min-h-screen bg-[#05070a] flex items-center justify-center p-6 relative overflow-hidden">
      {/* Background Glows */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
        <div className="absolute top-[10%] left-[20%] w-64 h-64 bg-emerald-500/10 blur-[100px] rounded-full" />
        <div className="absolute bottom-[10%] right-[20%] w-64 h-64 bg-blue-500/10 blur-[100px] rounded-full" />
      </div>

      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-xl w-full"
      >
        {/* Back to Home */}
        <Link to="/" className="inline-flex items-center text-slate-400 hover:text-white mb-8 transition-colors group">
          <ArrowLeft className="mr-2 group-hover:-translate-x-1 transition-transform" size={20} />
          <span className="text-lg font-medium">Back to Landing Page</span>
        </Link>

        <div className="bg-slate-900/50 backdrop-blur-xl border border-white/10 rounded-[2.5rem] p-10 lg:p-14 shadow-2xl">
          <header className="mb-10">
            <h2 className="text-4xl lg:text-5xl font-black text-white mb-4">Welcome Back</h2>
            <p className="text-xl text-slate-400 font-medium">Please sign in to access your secure ballot.</p>
          </header>

          <form onSubmit={handleLogin} className="space-y-8">
            {/* Email Field */}
            <div className="space-y-3">
              <label className="text-sm font-bold uppercase tracking-widest text-emerald-400 ml-1">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-500" size={24} />
                <input
                  type="email"
                  name="email"
                  placeholder="name@example.com"
                  className="w-full bg-slate-950 border-2 border-white/5 rounded-2xl py-6 pl-14 pr-6 text-xl text-white focus:border-emerald-500 focus:outline-none transition-all placeholder:text-slate-600"
                  value={formData.email}
                  onChange={handleChange}
                />
              </div>
            </div>

            {/* Password Field */}
            <div className="space-y-3">
              <label className="text-sm font-bold uppercase tracking-widest text-emerald-400 ml-1">Password</label>
              <div className="relative">
                <Lock className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-500" size={24} />
                <input
                  type="password"
                  name="password"
                  placeholder="••••••••"
                  className="w-full bg-slate-950 border-2 border-white/5 rounded-2xl py-6 pl-14 pr-6 text-xl text-white focus:border-emerald-500 focus:outline-none transition-all placeholder:text-slate-600"
                  value={formData.password}
                  onChange={handleChange}
                />
              </div>
            </div>

            {/* Error Message Section */}
            <AnimatePresence>
              {error && (
                <motion.div 
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="flex items-center gap-3 p-5 bg-red-500/10 border border-red-500/50 rounded-2xl text-red-400 font-bold"
                >
                  <AlertCircle size={24} />
                  <p className="text-lg">{error}</p>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Submit Button */}
            <motion.button
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
              type="submit"
              disabled={loading}
              className="w-full bg-emerald-500 hover:bg-emerald-400 disabled:bg-slate-700 text-slate-950 py-6 rounded-2xl text-2xl font-black shadow-[0_10px_30px_rgba(16,185,129,0.2)] transition-all flex justify-center items-center gap-3"
            >
              {loading ? (
                <>
                  <Loader2 className="animate-spin" size={28} />
                  <span>SECURE LOGGING IN...</span>
                </>
              ) : (
                "LOG IN TO VOTE"
              )}
            </motion.button>
          </form>

          <div className="mt-10 text-center">
            <p className="text-slate-500 text-lg">
              Don't have an account?{" "}
              <Link to="/register" className="text-emerald-400 font-bold hover:underline underline-offset-4">
                Register as a Voter
              </Link>
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

export default Login;