import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ShieldCheck, LayoutDashboard, UserCircle, LogIn } from "lucide-react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: "Home", path: "/", icon: <ShieldCheck size={20} /> },
    { name: "Dashboard", path: "/user-dashboard", icon: <LayoutDashboard size={20} /> },
    { name: "Login", path: "/login", icon: <LogIn size={20} /> },
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="fixed top-0 left-0 w-full z-[100] px-6 py-4">
      {/* Glass Container */}
      <div className="max-w-7xl mx-auto bg-slate-900/60 backdrop-blur-xl border border-white/10 rounded-3xl px-6 py-3 flex items-center justify-between shadow-2xl">
        
        {/* Logo Section */}
        <Link to="/" className="flex items-center gap-3 group">
          <div className="bg-emerald-500 p-2 rounded-xl group-hover:rotate-12 transition-transform">
            <ShieldCheck className="text-slate-950" size={28} />
          </div>
          <span className="text-2xl font-black tracking-tighter text-white">
            VOTE<span className="text-emerald-400">CHAIN</span>
          </span>
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-2">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`flex items-center gap-2 px-6 py-3 rounded-2xl font-bold text-lg transition-all ${
                isActive(link.path)
                  ? "bg-emerald-500 text-slate-950 shadow-lg shadow-emerald-500/20"
                  : "text-slate-400 hover:text-white hover:bg-white/5"
              }`}
            >
              {link.icon}
              {link.name}
            </Link>
          ))}
          
          <Link 
            to="/register" 
            className="ml-4 px-8 py-3 bg-white text-slate-950 rounded-2xl font-black text-lg hover:bg-emerald-400 transition-colors"
          >
            GET STARTED
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden p-3 text-white bg-slate-800 rounded-xl"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-24 left-6 right-6 bg-slate-900 border border-white/10 rounded-[2rem] p-6 shadow-2xl md:hidden"
          >
            <div className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  className={`flex items-center gap-4 p-5 rounded-2xl text-xl font-bold ${
                    isActive(link.path) ? "bg-emerald-500 text-slate-950" : "text-slate-300 bg-white/5"
                  }`}
                >
                  {link.icon}
                  {link.name}
                </Link>
              ))}
              <Link 
                to="/register"
                onClick={() => setIsOpen(false)}
                className="p-5 bg-emerald-400 text-slate-950 rounded-2xl text-xl font-black text-center"
              >
                REGISTER NOW
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;