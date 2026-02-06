import "@/App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "@/components/Home";
import FindMyHeart from "@/components/FindMyHeart";

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/find-my-heart" element={<FindMyHeart />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
