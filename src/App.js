import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import Reg from "./pages/Reg";
import Dashboard from "./pages/Dashboard";

function App(){
  
  return (
    <BrowserRouter>
    <Routes>
      <Route path="/" element={<Login/>}/>
      <Route path="/reg" element={<Reg />} />
      <Route path="/login" element={<Login />} />
      <Route path="/dashboard" element={<Dashboard />} />
    </Routes>
    </BrowserRouter>
  )
}

export default App;
