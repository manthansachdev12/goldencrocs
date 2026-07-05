import { ShoppingCart, Star, Heart, Sparkles, Plus, Zap, ArrowRight, Eye } from "lucide-react";
import { createOrder } from "../lib/orders";
import { motion } from "framer-motion";

const products = [
  // Original 4 (Enhanced with Images)
  { id: 1, name: "Order of the Unseen", price: 599, oldPrice: 1299, rating: 4.8, match: 98, img: "/images/stillness.webp", stock: "Low Stock" },
  { id: 2, name: "Harmony", price: 499, oldPrice: 1099, rating: 4.9, match: 95, img: "/images/harmony.webp", stock: "Fast Seller" },
  { id: 3, name: "Greek God", price: 499, oldPrice: 949, rating: 4.7, match: 92, img: "/images/greekgod.webp", stock: null },
  { id: 4, name: "Peace over Pain", price: 399, oldPrice: 699, rating: 4.6, match: 88, img: "/images/peace.webp", stock: "Best Value" },
  
  // 20 New Products
  { id: 5, name: "Vintage", price: 399, oldPrice: 849, rating: 4.9, match: 97, img: "/images/vintage.webp", stock: "New" },
  { id: 6, name: "PeaceOver", price: 299, oldPrice: 599, rating: 4.8, match: 94, img: "/images/peaceover.webp", stock: null },
  { id: 7, name: "Zero Fear - Rise", price: 399, oldPrice: 799, rating: 4.7, match: 91, img: "/images/ZeroFearRise.webp", stock: "Limited" },
  { id: 8, name: "Ruined hope", price: 599, oldPrice: 999, rating: 4.9, match: 89, img: "/images/Ruined.webp", stock: null },
  { id: 9, name: "Wrath - The Curse Within", price: 499, oldPrice: 799, rating: 4.7, match: 91, img: "/images/wrath.webp", stock: "Limited" },
  { id: 10, name: "Street Rebellion", price: 499, oldPrice: 899, rating: 4.9, match: 89, img: "/images/streetrebellion.webp", stock: null },
  { id: 11, name: "Forceful Move", price: 399, oldPrice: 799, rating: 4.7, match: 91, img: "/images/forceful.webp", stock: "Limited" },
  { id: 12, name: "Decision", price: 399, oldPrice: 799, rating: 4.9, match: 89, img: "/images/decisioncloseupM.jpg", stock: null },
  
  ];

export default function ProductGrid() {
  const handleAddToCart = (product: any) => {
    createOrder(product);
    console.log(`${product.name} added to cart!`);
  };

  return (
    <section className="py-24 px-6 bg-[#F8FAFC]">
      <div className="max-w-[1440px] mx-auto">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-blue-600 font-black text-[10px] uppercase tracking-[0.2em] bg-blue-50 w-fit px-4 py-1.5 rounded-full">
              {/* <Zap size={12} className="fill-blue-600" /> */}
              <span>Personalized for you</span>
            </div>
            <h2 className="text-6xl font-black text-slate-900 tracking-tighter leading-tight">
              Featured <span className="text-amber-500">Picks</span>
            </h2>
          </div>

          <div className="flex p-1.5 bg-slate-100/50 backdrop-blur-sm rounded-2xl border border-slate-200">
            <button className="px-8 py-3 rounded-xl bg-white text-slate-900 text-sm font-bold shadow-md transition-all active:scale-95">
              Top Trending
            </button>
            <button className="px-8 py-3 rounded-xl text-slate-500 text-sm font-bold hover:text-slate-900 transition-all flex items-center gap-2 group">
              View All <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12">
          {products.map((p, index) => (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: (index % 4) * 0.1 }}
              key={p.id}
              className="group relative flex flex-col h-full"
            >
              {/* Image Container */}
              <div className="relative aspect-square w-full bg-[#f1f5f9] rounded-[2.5rem] overflow-hidden group-hover:shadow-2xl transition-all duration-500">
                <img 
                  src={p.img} 
                  alt={p.name} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-in-out"
                />
                
                {/* Badges */}
                <div className="absolute top-5 left-5 flex flex-col gap-2">
                   <div className="bg-slate-900 text-white text-[10px] font-black px-3 py-1.5 rounded-xl uppercase tracking-widest shadow-lg w-fit">
                      Save {Math.round(((p.oldPrice - p.price)/p.oldPrice)*100)}%
                   </div>
                   {p.stock && (
                     <div className="bg-white/90 backdrop-blur-md text-orange-600 text-[9px] font-black px-3 py-1.5 rounded-xl uppercase tracking-widest shadow-sm w-fit border border-orange-100">
                        {p.stock}
                     </div>
                   )}
                </div>

                {/* AI Match Tooltip (Floats up on hover) */}
                <div className="absolute inset-x-5 bottom-5 z-20 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                   <div className="bg-white/80 backdrop-blur-xl p-3 rounded-2xl border border-white flex items-center justify-between shadow-2xl">
                      <span className="text-[10px] font-black text-slate-900 uppercase tracking-tighter flex items-center gap-1.5">
                         <Sparkles size={12} className="text-blue-600" /> Neural Match
                      </span>
                      <span className="text-blue-600 font-black text-xs">{p.match}%</span>
                   </div>
                </div>

                {/* Actions Overlay */}
                <div className="absolute top-5 right-5 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                   <button className="p-3 bg-white rounded-2xl text-slate-400 hover:text-red-500 shadow-xl transition-all active:scale-90">
                      <Heart size={20} />
                   </button>
                   <button className="p-3 bg-white rounded-2xl text-slate-400 hover:text-blue-600 shadow-xl transition-all active:scale-90">
                      <Eye size={20} />
                   </button>
                </div>
              </div>

              {/* Text Details Area */}
              <div className="mt-6 px-2 flex-1 flex flex-col">
                <div className="flex items-center gap-1.5 mb-2">
                  <Star size={14} fill="#fbbf24" className="text-amber-400" />
                  <span className="text-xs font-black text-slate-900">{p.rating}</span>
                  <span className="text-xs text-slate-400 font-bold ml-1">• Verified</span>
                </div>

                <h3 className="text-xl font-bold text-slate-900 tracking-tight group-hover:text-blue-600 transition-colors mb-4 line-clamp-1">
                  {p.name}
                </h3>

                <div className="mt-auto flex items-end justify-between">
                  <div>
                    <span className="block text-[10px] text-slate-400 font-bold line-through tracking-tighter mb-0.5">
                       MSRP ₹{p.oldPrice}
                    </span>
                    <span className="text-3xl font-black text-slate-900 tracking-tighter">
                      ₹{p.price}
                    </span>
                  </div>

                  <button
                    onClick={() => handleAddToCart(p)}
                    className="group/btn relative h-14 w-14 bg-slate-900 hover:w-36 hover:bg-blue-600 rounded-2xl transition-all duration-500 flex items-center justify-center overflow-hidden shadow-xl active:scale-95"
                  >
                    <div className="absolute left-4 flex items-center gap-3">
                      <Plus size={24} className="text-white shrink-0" />
                      <span className="text-white font-black text-[12px] opacity-0 group-hover/btn:opacity-100 transition-opacity whitespace-nowrap uppercase tracking-widest">
                        Add to Cart
                      </span>
                    </div>
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}