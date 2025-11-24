import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import logo from './assets/logo.png';
import hero from './assets/hero.png';
import catalogue from "./assets/Acrow h20 _ solider for wall Cata(press)-Attached test (1).pdf"
import Home from './Components/Home';
import Footer from './Components/Footer';
import ProductPage from './Components/ProductPage';
import Navbar from './Components/Navbar';









export default function App() {
  return (
    <div className="flex flex-col min-h-screen">
      <Router>
        <Navbar />
        <div className="grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/product" element={<ProductPage />} />
          </Routes>
        </div>
        <Footer />
      </Router>
    </div>
  );
}
