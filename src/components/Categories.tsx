import { ChevronRight, Sparkles, ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";

const categories = [
  { 
    name: "Oversized", 
    count: "1.2k+ Items", 
    image: "/images/oversized.webp", 
    accent: "from-blue-600/30" 
  },
  { 
    name: "Polos", 
    count: "850+ Items", 
    image: "/images/polos.webp", 
    accent: "from-purple-600/30" 
  },
  { 
    name: "Sportwear", 
    count: "400+ Items", 
    image: "/images/sportwear.webp", 
    accent: "from-pink-600/30" 
  },
  { 
    name: "Biowash", 
    count: "2.1k+ Items", 
    image: "/images/biowash.webp", 
    accent: "from-orange-600/30" 
  },
];

export default function Categories() {
  return (
    <section className="py-24 px-6 max-w-[1440px] mx-auto bg-transparent">
      
      {/* Dynamic Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-6 px-4">
        <div className="space-y-4">
          <div className="inline-flex items-center gap-2 bg-blue-50 px-4 py-1.5 rounded-full border border-blue-100">
            <Sparkles size={14} className="text-blue-600 animate-pulse" />
            <span className="text-blue-700 font-black text-[10px] uppercase tracking-[0.2em]">Smart Collections</span>
          </div>
          <h2 className="text-5xl md:text-7xl font-black text-slate-900 tracking-tighter leading-[0.85] mb-4">
            Browse by <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-amber-600">
              Department
            </span>
          </h2>
          <p className="text-slate-500 font-medium max-w-lg text-lg leading-relaxed">
            Neural-curated categories tailored to your browsing history and global tech trends.
          </p>
        </div>
        
        <button className="group flex items-center gap-3 bg-slate-900 text-white px-10 py-5 rounded-2xl font-black text-sm hover:bg-blue-600 transition-all shadow-2xl hover:shadow-blue-500/40 active:scale-95">
          View All Collections
          <ArrowUpRight size={20} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
        </button>
      </div>

      {/* Categories Grid - Adjusted for Width */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
        {categories.map((cat, index) => (
          <motion.div
            key={cat.name}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1, duration: 0.6 }}
            className="group relative h-[380px] rounded-[3rem] overflow-hidden cursor-pointer shadow-xl hover:shadow-[0_40px_80px_-15px_rgba(0,0,0,0.15)] transition-all duration-500"
          >
            {/* Background Image Layer */}
            <div className="absolute inset-0 z-0 transition-transform duration-700 ease-out group-hover:scale-105">
              <img 
                src={cat.image} 
                alt={cat.name} 
                className="w-full h-full object-cover"
              />
              {/* Overlay Gradients */}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/20 to-transparent" />
              <div className={`absolute inset-0 bg-gradient-to-br ${cat.accent} to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700`} />
            </div>

            {/* Content Layer */}
            <div className="absolute inset-0 z-10 p-10 md:p-14 flex flex-col justify-end">
              <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500 ease-out">
                <div className="flex items-center gap-3 mb-4">
                   <div className="w-10 h-[2px] bg-blue-500 rounded-full" />
                   <p className="text-white/70 font-black text-xs uppercase tracking-[0.3em]">
                    {cat.count}
                  </p>
                </div>
                
                <h3 className="text-4xl md:text-5xl font-black text-white mb-6 tracking-tight">
                  {cat.name}
                </h3>
                
                <div className="flex items-center gap-3 text-white font-bold text-sm bg-white/10 backdrop-blur-xl w-fit px-8 py-4 rounded-2xl border border-white/20 opacity-0 group-hover:opacity-100 transition-all duration-500 shadow-2xl">
                  Shop Department <ChevronRight size={18} />
                </div>
              </div>
            </div>

            {/* Subtle Top Gloss */}
            <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white/30 to-transparent" />
          </motion.div>
        ))}
      </div>
    </section>
  );
}