import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Investigation from "./pages/Investigation";
import Report from "./pages/Report";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/investigation" element={<Investigation />} />
        <Route path="/report" element={<Report />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;