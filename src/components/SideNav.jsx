import { NavLink, useNavigate } from 'react-router-dom'
import justLogo from '../assets/img/justLogo.webp'
import '../assets/styles/sideNav.scss'
import { toast } from 'react-toastify';
import {auth} from '../firebase'
import { signOut} from 'firebase/auth';

import { RxExit } from "react-icons/rx";
import { TbBed } from "react-icons/tb";
import { MdOutlineMedicalInformation } from "react-icons/md";
import { PiFlask } from "react-icons/pi";


const SideNav = () => {
  const redirect = useNavigate()
  const logoutUser = async () => {
    try {
      await signOut(auth);
      toast.info('Ви успішно вийшли');
      redirect('/');
    } catch (error) {
      toast.error('Виникла помилка, спройбуйте ще раз');
      throw error;
    }
  };
  return (
    <div className='nav-container'>
      <aside>
        <div className='nav-wrap'>
          <div className='top'>
          <div className='nav-logo-wrap'>
            <NavLink to={'/'}>
            <img className='only-logo' src={justLogo} alt="logo" />
            </NavLink>
          </div>
          <ul className='main-nav'>
            <li className='nav-item' title='Перейти до поліклініки'>
              <NavLink  className='link-a' to={'/cabinet/clinic'}>
                <MdOutlineMedicalInformation className="nav-icon"/>
              </NavLink>
            </li>
            <li className='nav-item' title='Перейти до стаціонару'>
              <NavLink className='link-a' to={'/cabinet/hospital'}>
                <TbBed className="nav-icon"/>
              </NavLink>
            </li>
            <li className='nav-item' title='Перейти до лабораторії'>
              <NavLink className='link-a' to={'/cabinet/laboratory'}>
                <PiFlask className="nav-icon"/>
              </NavLink>
            </li>           
          </ul>
          </div>
          <button className='nav-item' onClick={logoutUser} title='Вихід'>
            <RxExit className="nav-icon"/>
          </button>
        </div>
      </aside>
    </div>
  )
}

export default SideNav
