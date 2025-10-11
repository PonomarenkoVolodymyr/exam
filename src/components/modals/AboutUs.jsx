import '../../assets/styles/homePageModals.scss'
import { handleOverlayClick } from '../../helper'

const AboutUs = ({ onClose }) => {
  
    return (
      <>
          <div className='overlay' onClick={(e)=>handleOverlayClick(e, onClose)}></div>
          <div className="wrap">
              <h3>Про нас</h3>   
              <p className='modal-text'>Ми — команда ентузіастів, яка об’єдналася навколо ідеї покращення української охорони здоров’я.</p>
              <p className='modal-text'>Наша місія — розробити доступну, сучасну та зрозумілу систему, яка спростить роботу медиків та покращить догляд за пацієнтами. Ми віримо, що технології мають служити людям, тому створюємо продукт, орієнтований на реальні потреби лікарень та їхніх працівників.</p>  
          <button className='btn-close' onClick={onClose}></button>     
          </div>
          
      
      </>
    )
  }

export default AboutUs
