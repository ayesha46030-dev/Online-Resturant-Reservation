import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import MenuSection from "@/components/MenuSection";
import About from "@/components/About";
import Reservations from "@/components/Reservations";
import Footer from "@/components/Footer";
import Chatbot from "@/components/Chatbot";

const Index = () => (
  <div className="min-h-screen bg-background">
    <Navbar />
    <Hero />
    <MenuSection />
    <About />
    <Reservations />
    <Footer />
    <Chatbot />
  </div>
);

export default Index;
