import { BrowserRouter, Routes, Route } from "react-router-dom";

import Landing from "@/src/pages/Landing";
import Login from "../src/pages/Login";
import Orders from "../src/pages/Orders";
import Products from "../src/pages/Products";
import CartPage from "./pages/CartPage";

function App() {

  return (
    <BrowserRouter>

      <Routes>

        {/* Landing Page */}
        <Route path="/" element={<Landing />} />

        {/* Login Page */}
        <Route path="/login" element={<Login />} />

        {/* Product List */}
        <Route path="/products" element={<Products />} />

        {/* User Orders */}
        <Route path="/orders" element={<Orders />} />

        <Route path="/cart" element={<CartPage />} />

      </Routes>

    </BrowserRouter>
  );
}

export default App;