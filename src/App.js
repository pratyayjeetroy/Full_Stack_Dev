// import logo from './logo.svg';
import './App.css';
import About from './pages/about';
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Social from './pages/Social/Social.js'
import Gallery from './pages/Gallery/Gallery.js';
import UploadPicture from './pages/UploadPicture/UploadPicture.js';

function App() {
  return (
    <div className="App">
      <Router>
        <Routes>
          <Route path="/about" element={<About />} />
          <Route path="/" element={<Social />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/uploadpic" element={<UploadPicture />} />
        </Routes>
      </Router>
    </div>
  );
}

export default App;
