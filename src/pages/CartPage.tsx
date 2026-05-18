import { useEffect, useState } from "react";
import {
  Trash2,
  ShieldCheck,
  ChevronRight,
  MapPin,
  ShoppingBag,
  Zap,
  ArrowLeft,
  Loader2
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

import { db } from "../lib/firebase";
import {
  collection,
  query,
  where,
  onSnapshot,
  deleteDoc,
  doc
} from "firebase/firestore";

import { getAuth, onAuthStateChanged } from "firebase/auth";

export default function CartPage() {
  const [cartItems, setCartItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState<any>(null);

  // 🔐 AUTH
  useEffect(() => {
    const auth = getAuth();
    const unsub = onAuthStateChanged(auth, (u) => {
      setUser(u);
      setLoading(false);
    });
    return () => unsub();
  }, []);

  // 📦 FETCH FROM ORDERS
  useEffect(() => {
    if (!user) return;

    const q = query(
      collection(db, "orders"),
      where("userId", "==", user.uid)
    );

    const unsub = onSnapshot(q, (snapshot) => {
      const items = snapshot.docs.map((doc) => ({
        id: doc.id,
        name: doc.data().product,
        price: doc.data().price,
        qty: 1, // Default qty as per your logic
        image: doc.data().image || "/placeholder.png"
      }));
      setCartItems(items);
    });

    return () => unsub();
  }, [user]);

  // 🗑️ REMOVE ORDER
  const removeItem = async (id: string) => {
    try {
      await deleteDoc(doc(db, "orders", id));
    } catch (err) {
      console.error("Failed to remove item:", err);
    }
  };

  // 💰 CALC
  const totalPrice = cartItems.reduce(
    (acc, item) => acc + item.price * item.qty,
    0
  );

  // --- UI STATES (Enhanced) ---

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center h-screen bg-white">
        <Loader2 className="w-12 h-12 text-amber-500 animate-spin" />
        <p className="mt-4 font-black text-slate-900 tracking-tighter text-xl animate-pulse">
          Opening your <span className="text-amber-500">Vault...</span>
        </p>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#FCFCFD] px-6">
        <div className="text-center bg-white p-12 rounded-[3rem] shadow-2xl shadow-amber-500/5 border border-amber-50 max-w-md">
          <div className="bg-amber-50 w-20 h-20 rounded-3xl flex items-center justify-center mx-auto mb-6">
            <Zap className="text-amber-500" size={32} fill="currentColor" />
          </div>
          <h2 className="text-3xl font-black text-slate-900 mb-4 tracking-tight">Access Denied</h2>
          <p className="text-slate-500 mb-8 font-medium">Please login to view your exclusive selections in the cart.</p>
          <button className="w-full bg-slate-900 text-white py-4 rounded-2xl font-black uppercase tracking-widest hover:bg-amber-500 transition-all shadow-xl shadow-amber-500/10">
            Secure Login
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#FCFCFD] min-h-screen pt-32 pb-20">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* HEADER */}
        <div className="flex items-center justify-between mb-12">
          <div className="flex items-center gap-4">
            <div className="bg-gradient-to-br from-yellow-400 to-amber-500 p-3 rounded-2xl shadow-xl shadow-amber-200">
              <ShoppingBag className="text-white" size={28} />
            </div>
            <div>
              <h1 className="text-5xl font-black text-slate-900 tracking-tighter">
                Your <span className="text-amber-500">Vault</span>
              </h1>
              <p className="text-slate-500 font-bold uppercase text-[10px] tracking-[0.2em]">Neural Shopping Cart v2.0</p>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-10 items-start">
          
          {/* LEFT: CART ITEMS */}
          <div className="lg:col-span-2 space-y-6">
            
            {/* Delivery Context (Flipkart Style but Golden Theme) */}
            <div className="bg-white p-6 rounded-[2rem] border border-amber-50 shadow-sm flex justify-between items-center group hover:border-amber-200 transition-colors">
              <div className="flex items-center gap-4">
                <div className="bg-amber-50 p-3 rounded-2xl group-hover:bg-amber-100">
                  <MapPin size={20} className="text-amber-600" />
                </div>
                <div>
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Deliver to</p>
                  <p className="text-lg font-black text-slate-900 tracking-tight">Indore, MP <span className="text-amber-500 font-medium">452001</span></p>
                </div>
              </div>
              <button className="text-amber-600 font-black text-xs uppercase tracking-widest hover:text-amber-700">Change</button>
            </div>

            <div className="space-y-4">
              <AnimatePresence>
                {cartItems.length === 0 ? (
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-20 bg-white rounded-[3rem] border-2 border-dashed border-amber-100">
                    <p className="text-slate-400 font-black text-xl italic">The vault is empty...</p>
                  </motion.div>
                ) : (
                  cartItems.map((item) => (
                    <motion.div
                      layout
                      key={item.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      className="bg-white p-6 rounded-[2.5rem] flex flex-col sm:flex-row items-center justify-between border border-slate-100 shadow-sm hover:shadow-xl hover:shadow-amber-500/5 transition-all group"
                    >
                      <div className="flex items-center gap-6 w-full">
                        <div className="w-24 h-24 bg-slate-50 rounded-[1.5rem] overflow-hidden border border-slate-100 flex-shrink-0">
                          <img src={item.image} alt={item.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                        </div>
                        <div className="flex-1">
                          <h2 className="font-black text-xl text-slate-900 tracking-tight">{item.name}</h2>
                          <div className="flex items-center gap-3 mt-1">
                            <p className="text-amber-600 font-black text-lg">₹{item.price.toLocaleString()}</p>
                            <span className="text-[10px] font-black text-slate-400 uppercase bg-slate-50 px-2 py-0.5 rounded">Qty: {item.qty}</span>
                          </div>
                        </div>
                      </div>

                      <button
                        onClick={() => removeItem(item.id)}
                        className="mt-4 sm:mt-0 p-4 text-slate-300 hover:text-red-500 hover:bg-red-50 rounded-2xl transition-all"
                      >
                        <Trash2 size={22} />
                      </button>
                    </motion.div>
                  ))
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* RIGHT: SUMMARY (Sticky) */}
          <div className="lg:sticky lg:top-32 space-y-6">
            <div className="bg-slate-900 text-white p-8 rounded-[3rem] shadow-2xl shadow-amber-900/20 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/10 blur-3xl rounded-full" />
              
              <h2 className="text-xl font-black mb-8 border-l-4 border-amber-500 pl-4 tracking-tight uppercase">Price Details</h2>

              <div className="space-y-5">
                <div className="flex justify-between font-bold text-slate-400 text-sm">
                  <span>Subtotal ({cartItems.length} items)</span>
                  <span className="text-white">₹{totalPrice.toLocaleString()}</span>
                </div>
                <div className="flex justify-between font-bold text-slate-400 text-sm">
                  <span>Neural Delivery</span>
                  <span className="text-emerald-400 uppercase tracking-widest text-xs">Free</span>
                </div>
                
                <div className="h-[1px] bg-white/10 my-6" />
                
                <div className="flex justify-between items-end">
                  <div className="flex flex-col">
                    <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Total Amount</span>
                    <span className="text-4xl font-black text-yellow-400 tracking-tighter">₹{totalPrice.toLocaleString()}</span>
                  </div>
                </div>

                <button className="w-full mt-8 bg-gradient-to-r from-yellow-400 to-amber-500 text-slate-900 h-16 rounded-2xl font-black text-lg flex items-center justify-center gap-2 hover:scale-[1.02] active:scale-[0.98] transition-all shadow-xl shadow-amber-500/20 group">
                  Confirm Checkout
                  <ChevronRight className="group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>

            {/* TRUST SIGNAL */}
            <div className="bg-white border border-amber-100 p-6 rounded-[2rem] flex items-center gap-4 shadow-sm">
              <div className="bg-amber-50 p-3 rounded-2xl text-amber-600">
                <ShieldCheck size={28} />
              </div>
              <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest leading-relaxed">
                Your payment is <span className="text-slate-900">Encrypted</span> and secured by <span className="text-amber-600">Golden Guard</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}