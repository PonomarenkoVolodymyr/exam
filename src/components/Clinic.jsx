import '../assets/styles/clinicStyles/clinic.scss'
import { NavLink, Outlet } from 'react-router-dom'
const Clinic = () => { 
  
  return (
    <div className='work-container'>
      <div className='clinic-nav-wrap'>
        <ul className='clinic-nav'>
            <li>
              <NavLink className='clinic-nav-btn'  to={'/cabinet/clinic/search'}>Пошук пацієнта</NavLink>             
            </li>
            <li>
            <NavLink className='clinic-nav-btn'  to={'/cabinet/clinic/create'}>Створити пацієнта</NavLink>              
            </li>
            <li>
              <NavLink className='clinic-nav-btn'  to={'/cabinet/clinic/declarations'}>декларації</NavLink>                
            </li>
        </ul>
      </div>
      
      <Outlet/>    
     
    </div>
  )
}

export default Clinic
