import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/home";
import Login from "./pages/login";
import ScrollToTop from "./components/ScrollToTop";
import Registration from "./pages/registration";
import Admin from "./pages/panelAdmin";

function App() {
  return(
    <BrowserRouter>
      <ScrollToTop />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/registration" element={<Registration/>} />
        <Route path="/panelAdmin" element={<Admin/>} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;