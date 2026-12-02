import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/navbar";
import Landingpage from "./pages/landingpage";
import Aboutme from "./pages/about.jsx";
import Services from "./pages/services.jsx";
import Portfolio from "./pages/portfolio.jsx";
import Contact from './pages/contactme.jsx'
import Notfound from "./pages/notfound.jsx";

import Footer from "./components/footer.jsx";

function App() {
  return (
    <BrowserRouter>
      <div className="bg-[#f3f3f3] overflow-hidden min-h-screen">
        <Navbar />

        <Routes>
          <Route path="/" element={<Landingpage />} />
          <Route path="/about" element={<Aboutme />} />
           <Route path="/services" element={<Services />} />
           <Route path="/portfolio" element={<Portfolio />} />
           <Route path="/contact" element={<Contact />} />
           <Route path="/notfound" element={<Notfound />} />
    
        
          
        </Routes>

        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;