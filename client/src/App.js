import { Routes, Route } from "react-router-dom";
import Navbar    from "./components/Navbar";
import Footer    from "./components/Footer";
import Home      from "./pages/Home";
import Services  from "./pages/Services";
import About     from "./pages/About";
import Team      from "./pages/Team";
import Portfolio from "./pages/Portfolio";
import Pricing   from "./pages/Pricing";
import Blog      from "./pages/Blog";
import Contact   from "./pages/Contact";
import ServiceDetail from "./pages/ServiceDetail";
function App() {
  return (
    <div>
      <Navbar />
      <Routes>
       <Route path="/services/:slug" element={<ServiceDetail />} />
        <Route path="/"          element={<Home />} />
        <Route path="/services"  element={<Services />} />
        <Route path="/about"     element={<About />} />
        <Route path="/team"      element={<Team />} />
        <Route path="/portfolio" element={<Portfolio />} />
        <Route path="/pricing"   element={<Pricing />} />
        <Route path="/blog"      element={<Blog />} />
        <Route path="/contact"   element={<Contact />} />
      </Routes>
      <Footer />
    </div>
  );
}

export default App;