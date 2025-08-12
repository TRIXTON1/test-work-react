import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";


// Import your pages/components
import Home from "./pages/Home/test";

function App() {
  return (
    <div className="app-container">
      <Router>
        <Routes>
          <Route path="/" element={<Home />} />
        </Routes>
      </Router>
    </div>
  );
}

export default App;
