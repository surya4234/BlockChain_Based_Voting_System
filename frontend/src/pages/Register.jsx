import React, { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { User, Phone, Calendar, Mail, Lock, UserPlus, ArrowLeft, CheckCircle2 } from "lucide-react";
// function logout(reason = "Logged Out") {
//   setAccount(null);
//   setContract(null);
//   setIsAdmin(false);

//   setElectionId(0);
//   setElection(null);
//   setStatus("No Election");

//   setCandidates([]);
//   setWinner(null);
//   setTotalVotes(0);

//   toast.success(reason);
// }

function Register() {
  const [user, setUser] = useState({
    firstName: "",
    lastName: "",
    phno: "",
    dob: "",
    email: "",
    password: ""
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setUser({ ...user, [e.target.name]: e.target.value });
  };

  const register = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await axios.post("http://localhost:5000/register", user);
      setSuccess(true);
      // Give the user a moment to see the success state before redirecting
      setTimeout(() => navigate("/login"), 2000);
    } catch (err) {
      alert(err.response?.data?.message || "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#05070a] text-white flex items-center justify-center p-4 lg:p-8 relative overflow-hidden">
      {/* Dynamic Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-[-10%] right-[-5%] w-96 h-96 bg-blue-600/10 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-10%] left-[-5%] w-96 h-96 bg-emerald-600/10 blur-[120px] rounded-full" />
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-4xl w-full relative z-10"
      >
        {/* Back Link */}
        <Link to="/" className="inline-flex items-center text-slate-400 hover:text-emerald-400 mb-6 transition-colors font-bold text-lg">
          <ArrowLeft className="mr-2" size={20} /> Back to Home
        </Link>

        <div className="bg-slate-900/40 backdrop-blur-2xl border border-white/10 rounded-[3rem] p-8 lg:p-16 shadow-2xl">
          <div className="mb-10 text-center lg:text-left">
            <h2 className="text-4xl lg:text-6xl font-black mb-4">Voter Registration</h2>
            <p className="text-xl text-slate-400">Join the secure blockchain network to cast your vote.</p>
          </div>

          <form onSubmit={register} className="space-y-6">
            {/* Name Section */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="ml-1 text-sm font-bold text-emerald-400 uppercase tracking-widest">First Name</label>
                <div className="relative">
                  <User className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-500" size={22} />
                  <input name="firstName" placeholder="Jane" onChange={handleChange} className="w-full bg-slate-950/50 border-2 border-white/5 rounded-2xl py-5 pl-14 pr-6 text-xl focus:border-emerald-500 transition-all outline-none" required />
                </div>
              </div>
              <div className="space-y-2">
                <label className="ml-1 text-sm font-bold text-emerald-400 uppercase tracking-widest">Last Name</label>
                <div className="relative">
                  <User className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-500" size={22} />
                  <input name="lastName" placeholder="Doe" onChange={handleChange} className="w-full bg-slate-950/50 border-2 border-white/5 rounded-2xl py-5 pl-14 pr-6 text-xl focus:border-emerald-500 transition-all outline-none" required />
                </div>
              </div>
            </div>

            {/* Contact Section */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="ml-1 text-sm font-bold text-emerald-400 uppercase tracking-widest">Phone Number</label>
                <div className="relative">
                  <Phone className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-500" size={22} />
                  <input name="phno" type="tel" placeholder="95554324149" onChange={handleChange} className="w-full bg-slate-950/50 border-2 border-white/5 rounded-2xl py-5 pl-14 pr-6 text-xl focus:border-emerald-500 transition-all outline-none" required />
                </div>
              </div>
              <div className="space-y-2">
                <label className="ml-1 text-sm font-bold text-emerald-400 uppercase tracking-widest">Date of Birth</label>
                <div className="relative">
                  <Calendar className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-500" size={22} />
                  <input name="dob" type="date" onChange={handleChange} className="w-full bg-slate-950/50 border-2 border-white/5 rounded-2xl py-5 pl-14 pr-10 text-xl focus:border-emerald-500 transition-all outline-none invert-[0.8] hue-rotate-[160deg]" required />
                </div>
              </div>
            </div>

            {/* Auth Section */}
            <div className="space-y-6 pt-4 border-t border-white/5">
              <div className="space-y-2">
                <label className="ml-1 text-sm font-bold text-emerald-400 uppercase tracking-widest">Email Address</label>
                <div className="relative">
                  <Mail className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-500" size={22} />
                  <input name="email" type="email" placeholder="email@address.com" onChange={handleChange} className="w-full bg-slate-950/50 border-2 border-white/5 rounded-2xl py-5 pl-14 pr-6 text-xl focus:border-emerald-500 transition-all outline-none" required />
                </div>
              </div>
              <div className="space-y-2">
                <label className="ml-1 text-sm font-bold text-emerald-400 uppercase tracking-widest">Choose Password</label>
                <div className="relative">
                  <Lock className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-500" size={22} />
                  <input name="password" type="password" placeholder="••••••••" onChange={handleChange} className="w-full bg-slate-950/50 border-2 border-white/5 rounded-2xl py-5 pl-14 pr-6 text-xl focus:border-emerald-500 transition-all outline-none" required />
                </div>
              </div>
            </div>

            {/* Submit Button */}
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              type="submit"
              disabled={loading || success}
              className={`w-full py-6 rounded-3xl text-2xl font-black shadow-xl transition-all flex justify-center items-center gap-4 ${
                success ? "bg-emerald-600 text-white" : "bg-emerald-500 text-slate-950 hover:bg-emerald-400"
              }`}
            >
              {success ? (
                <>
                  <CheckCircle2 size={32} />
                  REGISTRATION COMPLETE!
                </>
              ) : loading ? (
                "CREATING SECURE ACCOUNT..."
              ) : (
                <>
                  <UserPlus size={28} />
                  CREATE VOTER ACCOUNT
                </>
              )}
            </motion.button>
          </form>

          <p className="mt-8 text-center text-slate-500 text-lg font-medium">
            Already registered?{" "}
            <Link to="/login" className="text-emerald-400 font-bold hover:underline underline-offset-4">
              Log in here
            </Link>
          </p>
        </div>
      </motion.div>
    </div>
  );
}

export default Register;