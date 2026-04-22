// import "@/styles/globals.css";
import "@fortawesome/fontawesome-free/css/all.min.css";
import NavBar from "@/components/NavBar";
import Footer from "@/components/Footer";
import "bootstrap/dist/css/bootstrap.min.css";
// import { imageOptimizer } from "next/dist/server/image-optimizer";
import { useEffect } from "react";

export default function App({ Component, pageProps }) {
  useEffect(() => {
    // Dynamically import Bootstrap JS only on client side to avoid "document is not defined"
    import("bootstrap/dist/js/bootstrap.min.js");
  }, []);

  if (Component.getLayout) {
    return Component.getLayout(<Component {...pageProps} />);
  }
  return (
    <>
      <NavBar />
      <div className="container">
        <Component {...pageProps} />
      </div>
      <Footer />
    </>
  );
}
