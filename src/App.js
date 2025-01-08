// import logo from './logo.svg';
import './App.css';
import Social from './pages/Social/Social.js'
import Gallery from './pages/Gallery/Gallery.js';
import UploadPicture from './pages/UploadPicture/UploadPicture.js';
import About from './pages/about';
import Home from './pages/home';
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Contact from './pages/contact';
import News from './pages/news';

function App() {
  return (
    <div className="App">
      <Router>
        <Routes>
          <Route path="/about" element={<About />} />
          <Route path="/social" element={<Social />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/uploadpic" element={<UploadPicture />} />
          <Route path="/about" element={<About />} />
          <Route path="/home" element={<Home />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/press" element={<News />} />
        </Routes>
      </Router>
    </div>
  );
}

export default App;
