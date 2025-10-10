import '../assets/styles/clinicStyles/clinic.scss'
import { NavLink, Outlet } from 'react-router-dom'
import MeetingPlaner from './ClinicComponents/MeetingPlaner'
const Clinic = () => { 
  
  return (
    <div className='clinic-container'>
      <div className='clinic-wrap'>
        <div className="clinic-outlet">
          <Outlet/>
        </div>
        <div className="clinic-meet">        
          <MeetingPlaner/>
        </div>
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
    </div>
  )
}

export default Clinic
