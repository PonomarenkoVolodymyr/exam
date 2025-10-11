import '../assets/styles/hospital.scss'
import devImg from '../assets/img/developing.webp'

const Hospital = () => {
  return (
    <div className="hospital-container">
      <div className='dev-wrap'>
        <div className='dev-title'>Сторінка Стаціонару в стадії розробки</div>
        <div className='dev-img-wrap'>
          <img className='dev-img' src={devImg} alt="developing" />
        </div>
      </div>
    </div>
  )
}

export default Hospital


