import '../assets/styles/laboratory.scss'
import devImg from '../assets/img/developing.webp'

const Laboratory = () => {
  return (
    <div className="lab-container">
      <div className='dev-wrap'>
        <div className='dev-title'>Сторінка Лабораторії в стадії розробки</div>
        <div className='dev-img-wrap'>
          <img className='dev-img' src={devImg} alt="developing" />
        </div>
      </div>
    </div>
  )
}

export default Laboratory


  