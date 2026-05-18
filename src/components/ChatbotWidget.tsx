import { useState } from "react";
import { MessageCircle, X, Sparkles, Maximize2, Headset, Zap } from "lucide-react";
import ChatInterface from "@/src/components/ChatInterface";

export default function ChatbotWidget() {
  const [open, setOpen] = useState(false);

  return (
    <>
      {open && (
        <div 
          className="fixed bottom-24 right-8 w-[450px] h-[680px] bg-white shadow-[0_32px_64px_-15px_rgba(245,158,11,0.15)] rounded-[3rem] overflow-hidden z-50 flex flex-col animate-in fade-in zoom-in-95 slide-in-from-bottom-20 duration-500 ease-out border border-amber-100"
          style={{
            backgroundImage: 'linear-gradient(white, white), linear-gradient(to bottom right, #fbbf24, #f59e0b)',
            backgroundOrigin: 'border-box',
            backgroundClip: 'padding-box, border-box',
            border: '2px solid transparent'
          }}
        >
          {/* ---------- GOLDEN LIGHT HEADER ---------- */}
          <div className="relative overflow-hidden bg-white/80 backdrop-blur-md border-b border-amber-50 px-8 py-6">
            {/* Background decorative glow */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-yellow-400/10 blur-[50px] rounded-full -mr-10 -mt-10"></div>
            
            <div className="relative flex justify-between items-center">
              <div className="flex items-center gap-4">
                <div className="relative">
                  <div className="bg-gradient-to-tr from-yellow-400 to-amber-500 p-3 rounded-2xl shadow-lg shadow-amber-200">
                    <Headset size={24} className="text-slate-900" />
                  </div>
                  <span className="absolute -bottom-1 -right-1 w-4 h-4 bg-emerald-500 border-2 border-white rounded-full"></span>
                </div>
                
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-black text-xl tracking-tight text-slate-900">Crocs Concierge</h3>
                    <Sparkles size={14} className="text-amber-500 animate-pulse" />
                  </div>
                  <p className="text-[10px] text-amber-600 font-black uppercase tracking-[0.15em] mt-0.5">
                    Neural Style Expert
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button className="hover:bg-amber-50 p-2 rounded-xl transition-all text-slate-400 hover:text-amber-600">
                  <Maximize2 size={18} />
                </button>
                <button 
                  onClick={() => setOpen(false)} 
                  className="bg-slate-50 hover:bg-red-50 p-2 rounded-xl transition-all group text-slate-400 hover:text-red-500"
                >
                  <X size={18} className="group-hover:rotate-90 transition-transform" />
                </button>
              </div>
            </div>
          </div>

          {/* Chat Interface Container */}
          <div className="flex-1 overflow-hidden bg-white">
            <ChatInterface />
          </div>

          {/* Premium Footer Info */}
          <div className="bg-slate-50/50 px-6 py-3 flex items-center justify-center gap-3 border-t border-slate-100">
             <Zap size={12} className="text-amber-500 fill-amber-500" />
             <span className="text-[10px] text-slate-400 font-black uppercase tracking-widest">
                Powered by Golden Neural Engine
             </span>
             <Zap size={12} className="text-amber-500 fill-amber-500" />
          </div>
        </div>
      )}

      {/* ---------- TRIGGER BUTTON: THE GOLDEN ORB ---------- */}
      <button
        onClick={() => setOpen(!open)}
        className={`fixed bottom-8 right-8 flex items-center gap-3 h-20 px-8 rounded-[2.5rem] shadow-[0_20px_40px_-10px_rgba(245,158,11,0.4)] transition-all duration-500 z-50 group overflow-hidden border-2 border-white/50 ${
          open 
          ? 'bg-slate-900 w-20' 
          : 'bg-gradient-to-r from-yellow-400 to-amber-500 hover:scale-105 active:scale-95 w-auto'
        }`}
      >
        <div className="relative z-10 flex items-center gap-3">
          {open ? (
            <X size={32} className="text-yellow-400 animate-in spin-in-90 duration-300" />
          ) : (
            <>
              <div className="relative">
                 <MessageCircle size={32} className="text-slate-900 group-hover:scale-110 transition-transform" />
                 <span className="absolute -top-1 -right-1 w-4 h-4 bg-slate-900 border-2 border-yellow-400 rounded-full flex items-center justify-center">
                    <span className="w-1.5 h-1.5 bg-yellow-400 rounded-full animate-pulse"></span>
                 </span>
              </div>
              <span className="font-black text-slate-900 text-lg pr-1">Ask Golden AI</span>
            </>
          )}
        </div>
        
        {/* Shine effect */}
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent -translate-x-full group-hover:animate-[shimmer_2s_infinite] pointer-events-none"></div>
      </button>

      <style>{`
        @keyframes shimmer {
          100% { transform: translateX(100%); }
        }
      `}</style>
    </>
  );
}