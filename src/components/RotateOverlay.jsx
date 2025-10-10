import rotateImg from '../assets/img/rotate.webp'
import '../assets/styles/rotateOverlay.scss'
const RotateOverlay = () => {
  return (
    <div className="rotate-overlay">
      <div className="rotate-wrap">
        <h3>Поверніть ваш телефон</h3>
        <p>Сервіс недоступний при книжній орієнтації телефону</p>
        <div className="rotate-img">
            <img src={rotateImg} alt="Поверніть пристрій" />
            </div>        
      </div>
    </div>
  )
}

export default RotateOverlay
