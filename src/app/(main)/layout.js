import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function MainLayout({ children }) {
  return (
    <>
      <Navbar />
      <main className="min-vh-100">{children}</main>
      <Footer />
    </>
  );
}
