import { Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import About from "./pages/About.jsx";
import MyWork from "./pages/MyWork.jsx";
import Contact from "./pages/Contact.jsx";
import data from "../data/portfolio.template.json";

function Frame({ children }) {
  return (
    <div className="frame">
      <header className="header">
        <h1>{data.about.siteTitle}</h1>
      </header>
      <Navbar />
      <main className="page">{children}</main>
    </div>
  );
}

export default function App() {
  return (
    <div className="stage">
      {/* Invisible copy of About Me. Its height sets where every page's
          frame starts, so the top does not move between pages. */}
      <div className="stage__sizer" aria-hidden="true" inert>
        <Frame>
          <About />
        </Frame>
      </div>
      <div className="stage__current">
        <Frame>
          <Routes>
            <Route path="/" element={<About />} />
            <Route path="/work" element={<MyWork />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </Frame>
      </div>
    </div>
  );
}
