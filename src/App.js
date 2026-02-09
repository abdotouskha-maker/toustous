import { Routes, Route, Link, Outlet, useLocation } from "react-router-dom";
import Home from "./Home";
import About from "./About";
import Header from "./Header";
import "./App.css";
import Footer from "./Footer";
import FreeTrial from "./FreeTrial";

function App() {
  const location = useLocation();
  const hideHeader = location.pathname === "/freetrial";
  const hideFooter = location.pathname === "/freetrial";
  return (
    <div>
      {!hideHeader && <Header />}

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/freetrial" element={<FreeTrial />} />
      </Routes>

      <Outlet />
      {!hideFooter && <Footer />}
    </div>
  );
}

export default App;
