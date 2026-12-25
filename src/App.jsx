import { Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import About from "./pages/About.jsx";
import MyWork from "./pages/MyWork.jsx";
import Contact from "./pages/Contact.jsx";
import data from "../data/portfolio.template.json";

export default function App() {
  return (
    <div className="frame">
      <header className="header">
        <h1>{data.about.name}</h1>
      </header>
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
