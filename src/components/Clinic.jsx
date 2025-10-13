import '../assets/styles/clinicStyles/clinic.scss'
import { NavLink, Outlet } from 'react-router-dom'
import MeetingPlaner from './ClinicComponents/MeetingPlaner'
import { useHeaderScroll } from '../hooks/useHeaderScroll'
import Contacts from './ClinicComponents/Contacts'
const Clinic = () => { 
  
   const  isSticky = useHeaderScroll(30)

  return (
    <div className='clinic-container'>
      <div className='clinic-wrap'>
        <ul className={`clinic-nav ${isSticky ? "stiky" : ""}` }>                      
              <li>
                <NavLink className='clinic-nav-btn'  to={'/cabinet/clinic/search'}>Пошук пацієнта</NavLink>             
              </li>
              <li>
              <NavLink className='clinic-nav-btn'  to={'/cabinet/clinic/create'}>Створити пацієнта</NavLink>              
              </li>             
        </ul>
        <div className='work-space'>
          <div className="clinic-outlet">
            <Outlet/>
          </div>
          <div className="clinic-meet">        
            <MeetingPlaner/>
          </div>     
        </div>
        <div className='work-space contacts-footer'>
          <Contacts/>
        </div>
      </div> 
    </div>
  )
}

export default Clinic
