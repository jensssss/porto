import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import BackgroundAnimation from './components/BackgroundAnimation';
import Footer from './components/Footer';
import Home from './components/Home';
import Contact from './components/Contact';

function App() {
  return (
    <div className="app-container">
      <BackgroundAnimation />
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}

export default App
