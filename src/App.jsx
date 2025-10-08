import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./components/Login";
import Home from "./components/Home";
import './assets/styles/fonts.scss'
import './assets/styles/styles.scss'
import { ToastContainer } from 'react-toastify';
import NotFound from "./components/NotFound";


function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Логин */}
        <Route path="/" element={<Home/>} />

        {/* Все страницы с Layout */}
        {/* <Route element={<Layout />}>
          <Route path="/home" element={<Home />} />
          <Route path="/about" element={<About />} />
        </Route> */}
        <Route path="*" element={<NotFound/>} />
      </Routes>
      <ToastContainer
          position="top-right"
          autoClose={5000}
          hideProgressBar={false}
          newestOnTop={false}
          closeOnClick={false}
          rtl={false}
          pauseOnFocusLoss
          draggable
          pauseOnHover
          theme="colored"
          // transition={Bounce}
        />
    </BrowserRouter>
    
  );
}

export default App;