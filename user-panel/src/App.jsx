
import { Routes, Route } from "react-router-dom";

import Home from "./pages/Home"
import About from "./pages/About"
import Contact from "./pages/Contact"
import Transaction from "./pages/Transaction"
import Register from "./pages/Register"
import Login from "./pages/Login"
import Budgets from "./pages/Budgets"

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/transactions" element={<Transaction />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/budgets" element={<Budgets />} />
    </Routes>
  );
};

export default App;
