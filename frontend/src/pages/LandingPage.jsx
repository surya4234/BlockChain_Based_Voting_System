import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const LandingPage = () => {
  return (
    <div className="min-h-screen bg-[#05070a] text-white selection:bg-emerald-500/30 overflow-x-hidden">
      {/* Background Glows */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-[10%] -left-[10%] w-[40%] h-[40%] bg-blue-900/20 blur-[120px] rounded-full" />
        <div className="absolute top-[20%] -right-[10%] w-[30%] h-[50%] bg-purple-900/10 blur-[120px] rounded-full" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-12 lg:py-24">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          {/* --- Left Column: Content --- */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-10"
          >
            <div className="space-y-4">
              <span className="inline-block px-4 py-2 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-sm font-bold tracking-widest uppercase">
                • Live & Secure Blockchain Network
              </span>
              <h1 className="text-5xl lg:text-7xl font-black leading-[1.1] tracking-tight text-slate-50">
                The Future of <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400">
                  Trusted Voting.
                </span>
              </h1>
              <p className="text-xl lg:text-2xl text-slate-400 leading-relaxed max-w-xl">
                A simple, tamper-proof platform for everyone. Your vote is encrypted, 
                verifiable, and recorded forever on the blockchain.
              </p>
            </div>

            {/* Features Grid - Made simpler and larger */}
            <div className="grid sm:grid-cols-2 gap-6">
              {[
                { icon: "🔐", title: "Military Grade", desc: "Top-tier encryption" },
                { icon: "⚖️", title: "100% Fair", desc: "Verifiable by anyone" },
                { icon: "⚡", title: "Instant", desc: "Real-time results" },
                { icon: "📱", title: "Easy Access", desc: "Voter-friendly design" }
              ].map((f, i) => (
                <div key={i} className="flex items-center gap-4 p-4 rounded-2xl bg-white/5 border border-white/10">
                  <span className="text-3xl">{f.icon}</span>
                  <div>
                    <h3 className="font-bold text-lg">{f.title}</h3>
                    <p className="text-slate-500 text-sm">{f.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Huge Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-5">
              <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} className="flex-1">
                <Link to="/register" className="flex justify-center items-center gap-3 w-full py-6 px-8 bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-2xl font-black rounded-3xl transition-all shadow-[0_0_40px_rgba(16,185,129,0.3)]">
                  REGISTER TO VOTE
                </Link>
              </motion.div>
              
              <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                <Link to="/login" className="flex justify-center items-center w-full py-6 px-12 bg-slate-800 hover:bg-slate-700 text-white text-2xl font-bold rounded-3xl border border-white/10 transition-all">
                  LOGIN
                </Link>
              </motion.div>
            </div>
          </motion.div>

          {/* --- Right Column: Visual Component --- */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="relative"
          >
            {/* Real-Time Result Mockup */}
            <div className="relative bg-gradient-to-b from-slate-800 to-slate-900 p-8 rounded-[3rem] border border-white/10 shadow-2xl backdrop-blur-xl">
              <div className="flex justify-between items-center mb-8">
                <div className="flex gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-500" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500" />
                  <div className="w-3 h-3 rounded-full bg-green-500" />
                </div>
                <div className="px-3 py-1 bg-emerald-500/20 text-emerald-400 rounded-full text-xs font-bold animate-pulse">
                  LIVE UPDATES
                </div>
              </div>

              <div className="space-y-8">
                <div>
                  <div className="flex justify-between mb-3 text-lg font-bold">
                    <span>Voter Turnout</span>
                    <span className="text-emerald-400">84%</span>
                  </div>
                  <div className="h-4 w-full bg-slate-700 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: "84%" }}
                      transition={{ duration: 2, delay: 0.5 }}
                      className="h-full bg-gradient-to-r from-blue-500 to-emerald-500" 
                    />
                  </div>
                </div>

                <div className="p-6 bg-white/5 rounded-2xl border border-white/5 space-y-4">
                  <p className="text-slate-400 font-bold uppercase text-xs tracking-widest">Current Leader</p>
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-blue-400 to-purple-500" />
                    <div>
                      <p className="text-2xl font-black italic tracking-tight">Candidate A</p>
                      <p className="text-emerald-400 font-bold text-lg underline underline-offset-4">452,109 Votes</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Verified Badge Overlay */}
              <div className="absolute -bottom-6 -right-6 bg-white text-slate-950 p-6 rounded-3xl shadow-2xl rotate-3 flex flex-col items-center border-4 border-emerald-500">
                 <span className="text-3xl mb-1">✅</span>
                 <span className="text-sm font-black uppercase tracking-tighter">Blockchain Verified</span>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </div>
  );
};

export default LandingPage;