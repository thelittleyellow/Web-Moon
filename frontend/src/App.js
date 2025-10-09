import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import SignUp from "./pages/SignUp";
import Login from "./pages/Login";
import About from "./pages/About";
import CharacterProfile from "./pages/CharacterProfile";
import { Toaster } from "./components/ui/sonner";

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/signup" element={<SignUp />} />
          <Route path="/login" element={<Login />} />
          <Route path="/about" element={<About />} />
          <Route path="/character/:characterName" element={<CharacterProfile />} />
          <Route path="/service" element={<div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-indigo-900 to-purple-900"><p className="text-white text-2xl">Service Page Coming Soon</p></div>} />
          <Route path="/contact" element={<div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-indigo-900 to-purple-900"><p className="text-white text-2xl">Contact Page Coming Soon</p></div>} />
        </Routes>
      </BrowserRouter>
      <Toaster />
    </div>
  );
}

export default App;