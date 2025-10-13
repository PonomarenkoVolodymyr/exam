import { Outlet } from "react-router-dom";
import '../assets/styles/styles.scss'
import DoctorInfo from "./DoctorInfo";
import SideNav from "./SideNav";

const Layout = () => {
  return (
    <div className="layout">
      <DoctorInfo/>
      <SideNav />
       
      <main className="main-content">
        <Outlet />
      </main>
    </div>
  );
};

export default Layout;
