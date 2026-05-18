import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Categories from "../components/Categories";
import ProductGrid from "../components/ProductGrid";
import Footer from "../components/Footer";
import ChatbotWidget from "../components/ChatbotWidget";

export default function Landing() {

  return (
    <div className="bg-gray-50 min-h-screen flex flex-col">

      <Navbar />

      <Hero />

      <Categories />

      <ProductGrid />

      <Footer />

      {/* Floating Chatbot */}
      <ChatbotWidget />

    </div>
  );
}