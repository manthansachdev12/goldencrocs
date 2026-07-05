import { ArrowRight, Sparkles, ShoppingBag, ShieldCheck, Zap, Star } from "lucide-react";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="relative w-full min-h-screen bg-white flex items-center overflow-hidden pt-20">
      
      {/* ---------- ENHANCED ANIMATED BACKGROUND ---------- */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Subtle Grid Pattern */}
        <div className="absolute inset-0 opacity-[0.03]" 
             style={{ backgroundImage: `radial-gradient(#000 1px, transparent 1px)`, backgroundSize: '30px 30px' }} 
        />
        
        {/* Golden Mesh Orbs */}
        <motion.div 
          animate={{ x: [0, 40, 0], y: [0, 60, 0], scale: [1, 1.1, 1] }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-[10%] -left-[5%] w-[50%] h-[50%] bg-yellow-100/60 rounded-full blur-[120px]" 
        />
        <motion.div 
          animate={{ x: [0, -50, 0], y: [0, 40, 0], scale: [1, 1.2, 1] }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut", delay: 2 }}
          className="absolute bottom-[10%] -right-[10%] w-[45%] h-[55%] bg-amber-100/50 rounded-full blur-[100px]" 
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-12 grid lg:grid-cols-2 gap-16 items-center">
        
        {/* LEFT SIDE: BRAND CONTENT */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          {/* AI Badge */}
          <div className="inline-flex items-center gap-2 bg-amber-50/80 backdrop-blur-sm border border-amber-100 shadow-sm text-amber-700 px-4 py-2 rounded-2xl text-sm font-bold mb-8">
            <Sparkles size={18} className="text-yellow-500 animate-pulse" />
            <span>AI-Powered Personalization</span>
          </div>

          <h1 className="text-6xl md:text-[5.5rem] font-black tracking-tighter text-slate-900 leading-[0.9] mb-8">
            Shop the <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-500 via-amber-500 to-yellow-600">
              Golden Standard.
            </span>
          </h1>

          <p className="text-xl text-slate-500 max-w-lg mb-12 leading-relaxed font-medium">
            Stop searching. Start finding. Our neural engine curates the world's best tech and fashion exactly for your taste.
          </p>

          <div className="flex flex-wrap gap-5">
            {/* Primary Button */}
            <button className="group relative bg-slate-900 text-white px-10 py-5 rounded-2xl font-black text-lg transition-all hover:bg-amber-500 hover:shadow-[0_20px_40px_rgba(245,158,11,0.3)] flex items-center gap-3">
              <ShoppingBag size={22} />
              Start Shopping
              <ArrowRight size={22} className="group-hover:translate-x-2 transition-transform" />
            </button>
            
            {/* Secondary Button */}
            <button className="px-10 py-5 bg-white/50 backdrop-blur-md border border-slate-200 text-slate-900 rounded-2xl font-black text-lg hover:bg-white hover:border-amber-400 transition-all shadow-sm">
              View Drops
            </button>
          </div>

          {/* Quick Stats */}
          <div className="mt-16 flex gap-10">
            <div>
              <p className="text-3xl font-black text-slate-900">50+</p>
              <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mt-1">Products</p>
            </div>
            <div className="w-[1px] h-12 bg-slate-200" />
            <div>
              <p className="text-3xl font-black text-slate-900">4.9/5</p>
              <div className="flex items-center gap-1 mt-1">
                <Star size={14} fill="#fbbf24" className="text-amber-400" />
                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Rating</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* RIGHT SIDE: PRODUCT SHOWCASE */}
        <div className="relative lg:block">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            className="relative w-full aspect-square"
          >
            {/* Main Showcase Container */}
            <div className="w-full h-full bg-white/40 backdrop-blur-md rounded-[4rem] shadow-[0_32px_64px_-16px_rgba(0,0,0,0.1)] border border-white/60 p-8 relative overflow-visible">
              <div className="w-full h-full bg-gradient-to-br from-slate-50 to-amber-50/30 rounded-[3rem] overflow-hidden flex items-center justify-center relative">
                 <img 
                   src="/images/logogolden.png" 
                   alt="Featured Product" 
                   className="w-[85%] h-[85%] object-contain drop-shadow-[0_45px_45px_rgba(0,0,0,0.15)] z-10 transition-transform duration-700 hover:scale-105 cursor-pointer"
                 />
                 
                 {/* Decorative AI Ring */}
                 <div className="absolute inset-0 border-[40px] border-amber-400/5 rounded-full animate-[spin_20s_linear_infinite]" />
                 <Zap size={240} className="absolute text-amber-200/20 -z-0 rotate-12" />
              </div>

              {/* Floating Card 1: Verified */}
              <motion.div 
                animate={{ y: [0, -15, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute top-10 -left-8 bg-white/80 backdrop-blur-xl p-5 rounded-3xl shadow-xl border border-white flex items-center gap-4 w-64 z-20"
              >
                <div className="w-12 h-12 bg-amber-100 rounded-2xl flex items-center justify-center text-amber-600">
                  <ShieldCheck size={24} />
                </div>
                <div>
                  <p className="font-black text-slate-900 text-md leading-tight">Verified AI</p>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Neural Match 99%</p>
                </div>
              </motion.div>

              {/* Floating Card 2: Review */}
              <motion.div 
                animate={{ y: [0, 15, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="absolute bottom-10 -right-8 bg-white/80 backdrop-blur-xl p-6 rounded-[2.5rem] shadow-xl border border-white w-72 z-20"
              >
                <div className="flex gap-1 mb-3">
                  {[1,2,3,4,5].map(i => <Star key={i} size={14} fill="#fbbf24" className="text-amber-400" />)}
                </div>
                <p className="font-bold text-slate-800 text-sm leading-snug mb-3">"The neural recommendation was spot on. Best purchase this year!"</p>
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-amber-400 to-yellow-200" />
                  <div>
                    <p className="text-[11px] font-black text-slate-900">Manthan Sachdev</p>
                    <p className="text-[9px] font-bold text-amber-600 uppercase">Verified Member</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}