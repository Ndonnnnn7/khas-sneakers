import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./Components/Navbar";
import Footer from "./Components/Footer";
import LandingPage from "./Pages/LandingPage";
import Product from "./Pages/Product";
import ProductDetail from "./Pages/ProductDetail";
import About from "./Pages/About";
import ScrollToTop from "./Components/ScrollToTop";

// === INI KUNCI UTAMANYA ===
// Menggabungkan 3 komponen (Landing, Product, About) ke dalam satu halaman panjang
const SinglePageCanvas = () => {
  return (
    <div className="flex flex-col w-full overflow-hidden">
      {/* 1. HERO SECTION */}
      <section id="home" className="w-full relative">
        <LandingPage />
      </section>

      {/* 2. THE MAMBA ARCHIVE (Product List) */}
      <section id="collection" className="w-full relative">
        <Product />
      </section>

      {/* 3. KENAPA KAMI? (About) */}
      <section id="about" className="w-full relative">
        <About />
      </section>
    </div>
  );
};

function App() {
  return (
    <Router>
      <ScrollToTop />

      <div className="bg-[#fff6ed] min-h-screen font-sans flex flex-col text-[#1e1e1e] selection:bg-[#ffa437] selection:text-white">
        <Navbar />

        <main className="flex-grow relative z-0">
          <Routes>
            {/* ROUTE UTAMA: Memanggil halaman gabungan yang memanjang ke bawah */}
            <Route path="/" element={<SinglePageCanvas />} />

            {/* ROUTE DETAIL PRODUK: Halaman yang muncul jika satu sepatu di klik */}
            <Route path="/product/:id" element={<ProductDetail />} />
          </Routes>
        </main>

        <Footer />
      </div>
    </Router>
  );
}

export default App;
