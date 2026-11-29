import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function ClientLayoutWrapper({ children }) {
  return (
    <div className="flex min-h-screen flex-col bg-white text-foreground font-sans">
      <Navbar />

      <div className="flex flex-1 flex-col">
        {children}
      </div>

      <Footer />
    </div>
  );
}