import '../../assets/styles/homePageModals.scss'
import { handleOverlayClick } from '../../helper'

const Support = ({ onClose }) => {
    return (
      <>
          <div className='overlay' onClick={(e)=>handleOverlayClick(e, onClose)}></div>
          <div className="wrap">
              <h3>Підтримка</h3>   
              <p className='modal-text'> Наша технічна підтримка завжди на зв’язку та готова допомогти вирішити будь-яке питання.</p>
              <p className='modal-text'>Н Ми також постійно стежимо за оновленнями законодавства та вимогами галузі, щоб наша система завжди відповідала актуальним стандартам і забезпечу</p>  
          <button className='btn-close' onClick={onClose}></button>     
          </div> 
      </>
    )
  }

export default Support

