import { Routes, Route } from "react-router-dom";
import { useState } from "react";
import ThemeContext from "./context/ThemeContext";

import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import About from "./pages/About";
import Profile from "./pages/Profile";
import NotFound from "./pages/NotFound";

function App() {
  const [theme, setTheme] = useState("light");
  return (
  <ThemeContext.Provider value={{ theme, setTheme }}>
    <div 
     style={{
    backgroundColor: theme === "light" ? "#ffffff" : "#1e1e1e",
    color: theme === "light" ? "#000000" : "#ffffff",
    minHeight: "100vh",
  }}> 
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/profile/:id" element={<Profile />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </div>
  </ThemeContext.Provider>
);
}

export default App;