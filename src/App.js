import { Routes, Route, Link, Outlet } from 'react-router-dom';
import Home from './Home';
import About from './About';
import Header from './Header';

function App() {
  return (
    <div style={{ padding: '20px' }}>
     <Header/>
      <hr />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
       
      </Routes>
      <Outlet /> {/* For nested routes if needed */}
    </div>
  );
}

export default App;
