import { auth, googleProvider } from "@/src/lib/firebase";
import { signInWithPopup } from "firebase/auth";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { ShoppingCart, Sparkles, ShieldCheck, ArrowRight, Star } from "lucide-react";
import { motion } from "framer-motion";

export default function Login() {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = async () => {
    setIsLoading(true);
    try {
      await signInWithPopup(auth, googleProvider);
      navigate("/");
    } catch (err) {
      console.error(err);
      alert("Login failed. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen w-full flex bg-[#FCFCFD] font-sans overflow-hidden">
      
      {/* --- LEFT SIDE: LIGHT GOLDEN BRAND SHOWCASE --- */}
      <div className="hidden lg:flex w-1/2 bg-[#FFFDF5] relative items-center justify-center p-12 overflow-hidden border-r border-amber-50">
        {/* Soft Mesh Gradients */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-[-10%] left-[-10%] w-[70%] h-[70%] bg-yellow-200/30 rounded-full blur-[120px]" />
          <div className="absolute bottom-[0%] right-[-5%] w-[60%] h-[60%] bg-amber-200/20 rounded-full blur-[100px]" />
          {/* Subtle Grid Overlay */}
          <div className="absolute inset-0 opacity-[0.15] mix-blend-overlay" style={{ backgroundImage: `radial-gradient(#B45309 0.5px, transparent 0.5px)`, backgroundSize: '30px 30px' }} />
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-10 max-w-lg"
        >
          <div className="flex items-center gap-3 mb-10">
            <div className="bg-gradient-to-br from-yellow-400 to-amber-500 p-3 rounded-2xl shadow-xl shadow-amber-200/50">
              <ShoppingCart className="text-white" size={32} strokeWidth={2.5} />
            </div>
            <h1 className="text-4xl font-black text-slate-900 tracking-tighter">
              Golden<span className="text-amber-500">Crocs</span>
            </h1>
          </div>

          <h2 className="text-6xl font-black text-slate-900 leading-[1] mb-8">
            Elevate your style with <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-500 to-amber-600">Golden AI.</span>
          </h2>
          
          <p className="text-slate-500 text-xl font-medium mb-12 leading-relaxed">
            The neural engine that understands your taste better than you do. Premium fashion, curated instantly.
          </p>

          {/* Premium Light Glass Testimonial */}
          <div className="bg-white/60 backdrop-blur-md border border-white p-8 rounded-[2.5rem] shadow-[0_20px_50px_rgba(245,158,11,0.1)]">
            <div className="flex gap-1 mb-4">
              {[1, 2, 3, 4, 5].map((s) => (
                <Star key={s} size={18} fill="#f59e0b" className="text-amber-500" />
              ))}
            </div>
            <p className="text-slate-800 text-lg font-bold italic mb-6 leading-snug">
              "The recommendations are pure gold. It's like having a personal stylist in my pocket."
            </p>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-yellow-400 to-amber-500 shadow-inner" />
              <div>
                <p className="text-md font-black text-slate-900">Manthan Sachdev</p>
                <p className="text-xs font-bold text-amber-600 uppercase tracking-widest">Premium Member</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* --- RIGHT SIDE: LOGIN FORM --- */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 relative bg-white">
        {/* Minimalist Accents */}
        <div className="absolute top-10 right-10 w-32 h-32 bg-amber-100/30 rounded-full blur-3xl" />
        
        <div className="w-full max-w-md relative z-10">
          <div className="text-center lg:text-left mb-12">
            <h3 className="text-4xl font-black text-slate-900 mb-3 tracking-tight">Welcome Back</h3>
            <p className="text-slate-500 text-lg font-medium">Please sign in to access your vault.</p>
          </div>

          {/* Google Button */}
          <button
            onClick={handleLogin}
            disabled={isLoading}
            className="w-full flex items-center justify-between bg-white border-2 border-slate-100 hover:border-yellow-400 py-5 px-8 rounded-2xl transition-all duration-300 group shadow-sm hover:shadow-xl hover:shadow-amber-500/10 active:scale-[0.98] disabled:opacity-50"
          >
            {isLoading ? (
              <div className="w-full flex justify-center">
                <div className="w-7 h-7 border-4 border-amber-500 border-t-transparent rounded-full animate-spin" />
              </div>
            ) : (
              <>
                <div className="flex items-center gap-4">
                  <img src="https://www.svgrepo.com/show/355037/google.svg" className="w-6 h-6" alt="Google" />
                  <span className="text-slate-700 font-black text-lg">Continue with Google</span>
                </div>
                <ArrowRight size={22} className="text-slate-300 group-hover:text-amber-600 group-hover:translate-x-1 transition-all" />
              </>
            )}
          </button>

          {/* Divider */}
          <div className="my-12 flex items-center gap-4">
            <div className="flex-1 h-[1px] bg-slate-100" />
            <span className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em]">Secure Auth</span>
            <div className="flex-1 h-[1px] bg-slate-100" />
          </div>

          {/* Feature Badges */}
          <div className="grid grid-cols-2 gap-4 mb-12">
            <div className="p-5 bg-amber-50/50 border border-amber-100 rounded-[2rem] flex flex-col items-center text-center group hover:bg-amber-50 transition-colors">
              <ShieldCheck className="text-amber-600 mb-3 group-hover:scale-110 transition-transform" size={24} />
              <span className="text-[10px] font-black text-slate-600 uppercase tracking-widest leading-tight">SSL Verified</span>
            </div>
            <div className="p-5 bg-amber-50/50 border border-amber-100 rounded-[2rem] flex flex-col items-center text-center group hover:bg-amber-50 transition-colors">
              <Sparkles className="text-amber-600 mb-3 group-hover:scale-110 transition-transform" size={24} />
              <span className="text-[10px] font-black text-slate-600 uppercase tracking-widest leading-tight">Neural Sync</span>
            </div>
          </div>

          <p className="text-center text-slate-400 font-medium text-sm">
            By logging in, you agree to the <span className="text-amber-600 font-bold cursor-pointer hover:underline">Golden Terms</span>
          </p>
        </div>
      </div>
    </div>
  );
}