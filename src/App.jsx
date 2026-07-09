import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Book from "./components/Book";
import About from "./components/About";
import Reviews from "./components/Reviews";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

function App() {
  return (
    <div className="min-h-screen bg-[#151515]">
      <Navbar />
      <Hero />
      <Book />
      <About />
      <Reviews />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;
