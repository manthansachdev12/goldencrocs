import { 
  Facebook, 
  Twitter, 
  Instagram, 
  Youtube, 
  Github, 
  Mail, 
  ShieldCheck, 
  Truck, 
  RotateCcw, 
  CreditCard,
  Sparkles
} from "lucide-react";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-white text-slate-600 font-sans border-t border-slate-100">
      
      {/* 1. Trust Signals Bar (Light Mode) */}
      <div className="bg-slate-50/50 border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-6 py-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            { Icon: Truck, title: "Fast Delivery", desc: "Free on orders over $99" },
            { Icon: ShieldCheck, title: "Secure Payment", desc: "100% Protected transactions" },
            { Icon: RotateCcw, title: "Easy Returns", desc: "30-day money back policy" },
            { Icon: CreditCard, title: "Installments", desc: "Buy now, pay later options" },
          ].map((item, idx) => (
            <div key={idx} className="flex items-center gap-4 group cursor-default">
              <div className="p-3 bg-white shadow-sm border border-slate-100 rounded-2xl group-hover:bg-yellow-400 group-hover:border-yellow-400 transition-all duration-300 group-hover:-translate-y-1">
                <item.Icon className="text-amber-500 group-hover:text-slate-900" size={24} />
              </div>
              <div>
                <h4 className="text-slate-900 font-black text-sm uppercase tracking-wider">{item.title}</h4>
                <p className="text-xs text-slate-500 font-medium">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 2. Main Footer Links */}
      <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
        
        {/* Brand Column */}
        <div className="lg:col-span-2 space-y-6">
          <Link to="/" className="flex items-center gap-2">
            <div className="bg-gradient-to-br from-yellow-400 to-amber-500 p-2 rounded-xl shadow-lg shadow-yellow-200">
              <Sparkles className="text-slate-900" size={24} />
            </div>
            <h2 className="text-2xl font-black text-slate-900 tracking-tighter">
              Golden<span className="text-amber-500">Crocs</span>
            </h2>
          </Link>
          <p className="text-slate-500 leading-relaxed max-w-sm font-medium">
            Redefining the shopping experience with neural-powered curation. Discover the golden standard of fashion and tech.
          </p>
          <div className="flex gap-4">
            {[Instagram, Twitter, Facebook, Youtube, Github].map((Icon, i) => (
              <a key={i} href="#" className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center hover:bg-yellow-400 hover:text-slate-900 transition-all group border border-slate-200/50">
                <Icon size={18} className="text-slate-600 group-hover:text-slate-900" />
              </a>
            ))}
          </div>
        </div>

        {/* Links Columns */}
        <div>
          <h4 className="text-slate-900 font-black uppercase tracking-widest text-xs mb-6 border-l-2 border-yellow-400 pl-3">Explore</h4>
          <ul className="space-y-4 text-sm font-bold">
            <li><Link to="/electronics" className="hover:text-amber-500 transition-colors">Electronics</Link></li>
            <li><Link to="/fashion" className="hover:text-amber-500 transition-colors">Fashion</Link></li>
            <li><Link to="/home" className="hover:text-amber-500 transition-colors">Home & Living</Link></li>
            <li><Link to="/offers" className="text-orange-500 hover:text-amber-600 transition-colors">Special Offers</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-slate-900 font-black uppercase tracking-widest text-xs mb-6 border-l-2 border-yellow-400 pl-3">Support</h4>
          <ul className="space-y-4 text-sm font-bold">
            <li><Link to="/orders" className="hover:text-amber-500 transition-colors">Track Orders</Link></li>
            <li><Link to="/returns" className="hover:text-amber-500 transition-colors">Return Policy</Link></li>
            <li><Link to="/help" className="hover:text-amber-500 transition-colors">Help Center</Link></li>
            <li><Link to="/contact" className="hover:text-amber-500 transition-colors">Contact Us</Link></li>
          </ul>
        </div>

        {/* Newsletter Column */}
        <div className="space-y-6">
          <h4 className="text-slate-900 font-black uppercase tracking-widest text-xs mb-6 border-l-2 border-yellow-400 pl-3">Stay Updated</h4>
          <p className="text-xs text-slate-500 font-bold leading-relaxed uppercase tracking-tighter">
            Get the latest drops and AI deals directly to your inbox.
          </p>
          <form className="relative group" onSubmit={(e) => e.preventDefault()}>
            <input 
              type="email" 
              placeholder="Email address"
              className="w-full bg-slate-50 border-2 border-slate-100 rounded-xl py-4 pl-4 pr-12 text-sm text-slate-900 focus:border-yellow-400 focus:bg-white outline-none transition-all"
            />
            <button className="absolute right-2 top-1/2 -translate-y-1/2 bg-yellow-400 p-2 rounded-lg hover:bg-amber-500 transition-colors shadow-md">
              <Mail size={18} className="text-slate-900" />
            </button>
          </form>
        </div>
      </div>

      {/* 3. Bottom Bar */}
      <div className="border-t border-slate-100 py-8 px-6 bg-slate-50/30">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">
            © 2026 GoldenCrocs Global. Built with <span className="text-amber-500">Neural Intelligence.</span>
          </p>
          <div className="flex gap-8 text-[10px] font-black text-slate-400 uppercase tracking-widest">
            <a href="#" className="hover:text-slate-900 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-slate-900 transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-slate-900 transition-colors">Sitemap</a>
          </div>
        </div>
      </div>
    </footer>
  );
}