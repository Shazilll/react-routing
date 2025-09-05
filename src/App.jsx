import './App.css'
import Navbar from './components/Navbar.jsx'
import { Routes, Route } from "react-router";

import About from './components/About.jsx';
import Contact from './components/Contact.jsx';
import Login from './components/Login.jsx';
import Dashboard from './components/Dashboard.jsx';
import Register from './components/Register.jsx';

function App() {
  return (
    <>
      <Routes>
        <Route path='/' element={<Login/>}/>
        <Route path='/register' element={<Register/>}/>
        <Route path="/dashboard" element={<Dashboard/>}/>
        <Route path='/about' element={<><Navbar/><About/></>}/>
        <Route path='/contact' element={<><Navbar/><Contact/></>}/>
      </Routes>
    </>
  );
}

export default App;