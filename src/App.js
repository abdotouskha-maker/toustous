import { Routes, Route, Link, Outlet } from 'react-router-dom';
import Home from './Home';
import About from './About';
import Header from './Header';
import './App.css'
import Footer from './Footer';

function App() {
  return (
    <div>
     <Header/>
      
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
       
      </Routes>
      <Outlet /> {/* For nested routes if needed */}
      <Footer/>
    </div>
  );
}

export default App;
