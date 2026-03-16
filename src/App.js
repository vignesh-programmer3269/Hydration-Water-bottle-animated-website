import { BrowserRouter as Router, Route, Routes } from "react-router-dom";

import HeroSection from "./components/HeroSection";
import OrderPage from "./components/OrderPage";
import "./App.css";

function App() {
  return (
    <div className="App">
      <Router>
        <Routes>
          <Route exact path="/" element={<HeroSection />} />
          <Route path="/order" element={<OrderPage />} />
        </Routes>
      </Router>
    </div>
  );
}

export default App;
