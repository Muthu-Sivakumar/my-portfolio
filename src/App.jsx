import { Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import About from "./pages/About.jsx";
import MyWork from "./pages/MyWork.jsx";
import Contact from "./pages/Contact.jsx";

export default function App() {
  return (
    <div className="site">
      <Navbar />
      <main className="page">
        <Routes>
          <Route path="/" element={<About />} />
          <Route path="/work" element={<MyWork />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </main>
    </div>
  );
}
