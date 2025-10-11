import '../../assets/styles/homePageModals.scss'
import { handleOverlayClick } from '../../helper'


const Product = ({ onClose }) => {
  return (
    <>
        <div className='overlay' onClick={(e)=>handleOverlayClick(e, onClose)}></div>
        <div className="wrap">
            <h3>Продукт</h3>   
            <p className='modal-text'>Наша медична система — це сучасне рішення, створене для покращення щоденної роботи лікарень та лікарів. </p>
            <p className='modal-text'>Ми пишаємося тим, що тісно співпрацюємо з медичними фахівцями, уважно слухаємо їхні відгуки та враховуємо кожне побажання. Саме тому наша система поєднує в собі інтуїтивно зрозумілий інтерфейс, потужні інструменти для аналітики та зручне управління пацієнтами — все, що потрібно для ефективної та якісної медичної практики.</p>  
        <button className='btn-close' onClick={onClose}></button>     
        </div>
    
    </>
  )
}

export default Product
