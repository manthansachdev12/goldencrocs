import { useEffect, useState } from "react";
import { collection, getDocs, query, where } from "firebase/firestore";
import { onAuthStateChanged } from "firebase/auth";
import { db, auth } from "../lib/firebase";
import { Package, Truck, ChevronRight, ShoppingBag, Sparkles } from "lucide-react";

interface Order {
  id: string;
  orderId?: number;
  product?: string;
  price?: number;
  status?: string;
  userId?: string;
}

export default function Orders() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (!user) {
        setLoading(false);
        return;
      }
      try {
        const q = query(
          collection(db, "orders"),
          where("userId", "==", user.uid)
        );
        const snapshot = await getDocs(q);
        const data: Order[] = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...(doc.data() as Omit<Order, "id">),
        }));
        setOrders(data);
      } catch (err) {
        console.error("Error fetching orders:", err);
      } finally {
        setLoading(false);
      }
    });
    return () => unsubscribe();
  }, []);

  /* --- Premium Loading Screen --- */
  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center h-screen bg-white">
        <div className="relative">
          <div className="w-16 h-16 border-4 border-amber-100 rounded-full"></div>
          <div className="absolute top-0 left-0 w-16 h-16 border-4 border-yellow-400 border-t-transparent rounded-full animate-spin"></div>
        </div>
        <p className="text-slate-900 font-black mt-6 tracking-tighter text-xl animate-pulse">
          Syncing your <span className="text-amber-500">Vault...</span>
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FCFCFD] py-20 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-4xl mx-auto">
        
        {/* Header */}
        <div className="mb-12">
          <div className="flex items-center gap-3 mb-2">
            <Sparkles className="text-yellow-500" size={24} />
            <h1 className="text-5xl font-black text-slate-900 tracking-tighter">
              My <span className="text-amber-500">Orders</span>
            </h1>
          </div>
          <p className="text-slate-500 font-medium text-lg">
            Manage your selections and track real-time neural delivery.
          </p>
        </div>

        {/* Empty State */}
        {orders.length === 0 ? (
          <div className="bg-white rounded-[3rem] p-20 text-center shadow-2xl shadow-amber-500/5 border border-amber-50">
            <div className="bg-amber-50 w-24 h-24 rounded-[2rem] flex items-center justify-center mx-auto mb-8">
              <Package className="text-amber-400" size={44} />
            </div>
            <h3 className="text-2xl font-black text-slate-900 mb-2 tracking-tight">
              Your vault is empty
            </h3>
            <p className="text-slate-500 mb-10 max-w-xs mx-auto font-medium">
              Discover the golden standard of fashion and tech right now.
            </p>
            <button className="bg-slate-900 hover:bg-amber-500 text-white hover:text-slate-900 px-10 py-4 rounded-2xl font-black transition-all shadow-xl shadow-amber-500/10 active:scale-95">
              Start Exploring
            </button>
          </div>
        ) : (
          <div className="grid gap-8">
            {orders.map((o) => (
              <div
                key={o.id}
                className="group bg-white rounded-[2.5rem] p-8 flex flex-col md:flex-row md:items-center justify-between border border-slate-100 shadow-sm hover:shadow-2xl hover:shadow-amber-500/10 hover:border-amber-200 transition-all duration-500"
              >
                <div className="flex items-center gap-8">
                  {/* Product Icon */}
                  <div className="h-24 w-24 bg-slate-50 rounded-[1.75rem] flex items-center justify-center group-hover:bg-amber-50 transition-colors duration-500 relative overflow-hidden">
                    <ShoppingBag className="text-slate-300 group-hover:text-amber-500 transition-colors z-10" size={32} />
                    <div className="absolute inset-0 bg-gradient-to-tr from-yellow-400/0 to-yellow-400/10 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>

                  {/* Product Info */}
                  <div>
                    <div className="flex items-center gap-3 mb-2">
                      <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest bg-slate-50 px-3 py-1 rounded-lg border border-slate-100">
                        ID: {o.orderId ? o.orderId.toString().slice(0, 8) : "N/A"}
                      </span>
                      <span
                        className={`text-[10px] font-black px-3 py-1 rounded-lg uppercase tracking-[0.15em] ${
                          (o.status || "processing").toLowerCase() === "delivered"
                            ? "bg-emerald-50 text-emerald-700 border border-emerald-100"
                            : "bg-amber-50 text-amber-700 border border-amber-100"
                        }`}
                      >
                        {o.status || "Processing"}
                      </span>
                    </div>
                    <h3 className="text-2xl font-black text-slate-900 leading-tight tracking-tight group-hover:text-amber-600 transition-colors">
                      {o.product || "Premium Selection"}
                    </h3>
                    <p className="text-slate-900 font-black text-xl mt-2">
                      ₹{o.price ? o.price.toLocaleString() : "0"}
                    </p>
                  </div>
                </div>

                {/* Actions */}
                <div className="mt-8 md:mt-0 flex items-center gap-4">
                  <button className="flex-1 md:flex-none bg-white border-2 border-slate-100 hover:border-amber-200 text-slate-600 font-black px-8 py-4 rounded-2xl transition-all uppercase text-xs tracking-widest">
                    Details
                  </button>
                  <button
                    onClick={() => {
                      window.dispatchEvent(
                        new CustomEvent("chat-message", {
                          detail: `track order ${o.orderId}`,
                        })
                      );
                    }}
                    className="flex-1 md:flex-none flex items-center justify-center gap-3 bg-slate-900 hover:bg-amber-500 text-white hover:text-slate-900 font-black px-8 py-4 rounded-2xl transition-all shadow-xl shadow-amber-500/10 active:scale-95 group/btn uppercase text-xs tracking-widest"
                  >
                    <Truck size={18} />
                    Track
                    <ChevronRight size={16} className="group-hover/btn:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Footer */}
        <div className="mt-20 text-center border-t border-slate-100 pt-10">
          <p className="text-slate-400 font-bold uppercase tracking-widest text-xs">
            Need help with an order?{" "}
            <span className="text-amber-600 cursor-pointer hover:text-yellow-500 transition-colors ml-2">
              Contact Neural Support
            </span>
          </p>
        </div>
      </div>
    </div>
  );
}