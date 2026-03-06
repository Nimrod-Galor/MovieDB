import { Routes, Route } from "react-router-dom";

import Home from "./pages/Home"
import Favorites from "./pages/Favorites"

import Footer from "./components/Footer"
import Navbar from "./components/Navbar"

function App() {

  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/favorites" element={<Favorites />} />
      </Routes>
      <Footer />
    </>
  )
}

export default App
