import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Nav";
import Product from "./pages/Product";
import Login from "./pages/Login";
import Home from "./pages/Home";
import AddSeller from "./pages/Seller";

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/product" element={<Product />} />
        <Route path="/seller"  element={<AddSeller/>}/>
        <Route path="/login" element={<Login />} />
   
      </Routes>
    </>
  );
}

export default App;
