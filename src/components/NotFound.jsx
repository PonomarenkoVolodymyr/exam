import { NavLink } from 'react-router-dom'
import notFound from '../assets/img/notFound.webp'
import '../assets/styles/styles.scss'
import '../assets/styles/notFound.scss'

const NotFound = () => {
  return (
    <div className='not-found'>
        <NavLink className="btn" to={'/'}>Повернутись</NavLink>        
        <div className='wrap-img'>
            <img src={notFound} alt="Not Found" />
        </div>
    </div>
  )
}

export default NotFound