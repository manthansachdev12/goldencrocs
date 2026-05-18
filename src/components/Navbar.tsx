import { useEffect, useState, useRef } from "react";
import { auth } from "../lib/firebase";
import { onAuthStateChanged, signOut, User as FirebaseUser } from "firebase/auth";
import {
  ShoppingCart,
  Search,
  User,
  Menu,
  MapPin,
  ChevronDown,
  Bell,
  Sparkles,
  LogOut,
  Loader2,
  X,
} from "lucide-react";
import { Link, useNavigate } from "react-router-dom";

export default function Navbar() {
  const [user, setUser] = useState<FirebaseUser | null>(null);
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [cartCount] = useState(3);

  const dropdownRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  // 🔹 Auth state
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });
    return () => unsubscribe();
  }, []);

  // 🔹 Close dropdown on outside click
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setIsDropdownOpen(false);
      }
    };

    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  // 🔹 Logout
  const handleLogout = async () => {
    try {
      setIsLoggingOut(true);
      await signOut(auth);
      navigate("/");
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoggingOut(false);
    }
  };

  // 🔹 Search
  const handleSearch = () => {
    if (!searchQuery.trim()) return;
    navigate(`/search?q=${searchQuery}`);
  };

  const firstName = user?.displayName?.split(" ")[0] || "User";

  return (
    <div className="fixed top-0 left-0 w-full z-[9999] px-4 pt-4">
      <nav className="max-w-[1440px] mx-auto flex flex-col gap-3">

        {/* 🔥 MAIN NAV */}
        <div className="bg-white/80 backdrop-blur-lg border rounded-2xl shadow">

          <div className="px-4 lg:px-8 h-16 flex items-center gap-4 lg:gap-8">

            {/* LOGO + MENU */}
            <div className="flex items-center gap-4">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="lg:hidden p-2 hover:bg-slate-100 rounded-xl"
              >
                {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>

              <Link to="/" className="text-2xl font-black">
                Golden<span className="text-yellow-400">Crocs</span>
              </Link>
            </div>

            {/* LOCATION */}
            <div className="hidden xl:flex items-center gap-2 px-3 py-1.5 hover:bg-slate-100 rounded-xl cursor-pointer">
              <MapPin size={18} className="text-yellow-500" />
              <span className="text-sm font-bold">MP 452001</span>
            </div>

            {/* 🔍 SEARCH */}
            <div className="flex-1 max-w-2xl">
              <div className="flex items-center bg-slate-100 rounded-xl border focus-within:border-yellow-400 p-1">
                <input
                  type="text"
                  placeholder="Search products..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleSearch()}
                  className="w-full bg-transparent px-4 h-[38px] outline-none"
                />
                <button
                  onClick={handleSearch}
                  className="bg-yellow-400 hover:bg-yellow-500 px-5 h-[38px] rounded-lg"
                >
                  <Search size={20} />
                </button>
              </div>
            </div>

            {/* RIGHT SIDE */}
            <div className="flex items-center gap-4">

              {/* 👤 ACCOUNT */}
              {user ? (
                <div ref={dropdownRef} className="relative">
                  <button
                    onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                    className="flex flex-col px-3 py-1.5 hover:bg-slate-100 rounded-xl"
                  >
                    <span className="text-xs text-slate-500">Hi, {firstName}</span>
                    <div className="flex items-center gap-1 font-bold text-slate-900">
                      Account <ChevronDown size={12} />
                    </div>
                  </button>

                  {isDropdownOpen && (
                    <div className="absolute right-0 mt-2 w-48 bg-white border shadow-xl rounded-xl py-2 z-[9999]">
                      <Link
                        to="/profile"
                        onClick={() => setIsDropdownOpen(false)}
                        className="flex items-center gap-2 px-4 py-2 hover:bg-yellow-50"
                      >
                        <User size={16} /> Profile
                      </Link>

                      <button
                        onClick={handleLogout}
                        className="flex items-center gap-2 px-4 py-2 text-red-500 hover:bg-red-50 w-full"
                      >
                        {isLoggingOut ? (
                          <Loader2 size={16} className="animate-spin" />
                        ) : (
                          <LogOut size={16} />
                        )}
                        Logout
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                <Link to="/login" className="px-4 py-2 border rounded-xl">
                  Sign In
                </Link>
              )}

              {/* 🔔 NOTIFICATIONS */}
              <button className="relative">
                <Bell size={22} />
                <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full" />
              </button>

              {/* 🛒 CART */}
              <Link to="/cart" className="relative">
                <ShoppingCart size={24} />
                <span className="absolute -top-2 -right-2 bg-yellow-500 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
                  {cartCount}
                </span>
              </Link>
            </div>
          </div>
        </div>

        {/* 📱 MOBILE MENU */}
        {isMenuOpen && (
          <div className="lg:hidden bg-white rounded-xl shadow p-4 flex flex-col gap-3">
            <Link to="/ai-deals">AI Deals</Link>
            <Link to="/best-sellers">Best Sellers</Link>
            <Link to="/electronics">Electronics</Link>
            <Link to="/fashion">Fashion</Link>
          </div>
        )}

        {/* 🔽 SUB NAV */}
        <div className="hidden lg:flex bg-white/60 backdrop-blur rounded-2xl px-6 h-10 items-center gap-6">
          <Link to="/ai-deals" className="flex gap-1 items-center text-xs font-bold">
            <Sparkles size={14} /> AI Deals
          </Link>
          <Link to="/best-sellers">Best Sellers</Link>
          <Link to="/electronics">Electronics</Link>
          <Link to="/fashion">Fashion</Link>
        </div>

      </nav>
    </div>
  );
}