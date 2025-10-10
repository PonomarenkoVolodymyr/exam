import React, { useEffect, useState } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Home from "./components/Home";
import './assets/styles/fonts.scss'
import './assets/styles/styles.scss'
import { ToastContainer } from 'react-toastify';
import NotFound from "./components/NotFound";
import RotateOverlay from "./components/RotateOverlay";
import Loader from './components/Loader/index'
import { auth } from "./firebase"; 
import { onAuthStateChanged } from "firebase/auth";
import Layout from "./components/Layout";
import Clinic from "./components/Clinic";
import Laboratory from "./components/Laboratory";
import Hospital from "./components/Hospital";
import SearchPatient from "./components/ClinicComponents/SearchPatient";
import CreatePatient from "./components/ClinicComponents/CreatePatient";
import Declarations from "./components/ClinicComponents/Declarations";


function App() {
  const [userWidth, setUserWidth] = useState(window.innerWidth);
  const [isLogIn, setIsLogin] = useState(false);
  const [loading, setLoading] = useState(true); // добавляем состояние загрузки

  // Проверка авторизации
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        // Пользователь авторизован
        setIsLogin(true);
        console.log("User is logged in:", user.email);
      } else {
        // Пользователь не авторизован
        setIsLogin(false);
        console.log("User is not logged in");
      }
      setLoading(false); // завершаем загрузку
    });

    // Очистка подписки при размонтировании
    return () => unsubscribe();
  }, []);

  // Оригинальный useEffect для ширины окна
  useEffect(() => {
    const updateWidth = () => {
      setTimeout(() => {
        setUserWidth(window.innerWidth);
      }, 100);
    };

    window.addEventListener("resize", updateWidth);
    window.addEventListener("orientationchange", updateWidth);
    updateWidth();

    return () => {
      window.removeEventListener("resize", updateWidth);
      window.removeEventListener("orientationchange", updateWidth);
    };
  }, []);

  // Показываем загрузку пока проверяем авторизацию
  if (loading) {
    return (
      <Loader/>
    );
  }
  return (
    <>
      <BrowserRouter>
      <Routes>
        <Route path="/" element={isLogIn ? <Navigate to="/cabinet/clinic" replace /> : <Home />} />
         
        <Route path="/cabinet" element={<Layout />}>
          {/* <Route path="clinic" element={<Clinic />} /> */}
          <Route path="clinic" element={<Clinic />}>
            <Route path="search" element={<SearchPatient />} />
            <Route path="create" element={<CreatePatient />} />
            <Route path="declarations" element={<Declarations />} />
            <Route index element={<SearchPatient />} />
          </Route>


          <Route path="hospital" element={<Hospital />} />
          <Route path="laboratory" element={<Laboratory />} />          
          <Route index element={<Navigate to="clinic" replace />} />
        </Route>

  <Route path="*" element={<NotFound />} />
</Routes>
      </BrowserRouter>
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
        {userWidth <=565 && <RotateOverlay/>}
      </>
  );
}

export default App;



