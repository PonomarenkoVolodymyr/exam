import logo from '../assets/img/logo-2.webp'
import { useModal } from '../hooks/useModal'
import '../assets/styles/home.scss'
import Login from './Login'
const Header = () => {
    const showLogin = useModal()
    
  return (
    <>
    <header>
            <div className='logo-wrap'>
                 <a href='#'> <img className='header-logo' src={logo} alt="logo" /></a>            
            </div>        
            <ul className='nav'>
                <li><a className='nav-title' href='#product'>Продукт</a></li>
                <li><a className='nav-title' href='#about'>Про нас</a></li>
                <li><a className='nav-title' href='#news'>Новини</a></li>
                <li><a className='nav-title' href='#support'>Підтримка</a></li>
            </ul>
            <button className='btn-login'  type='button' onClick={showLogin.open} title='Вхід в систему'>
                Вхід
            </button>
     </header>     
     {showLogin.isOpen && <Login onClose={showLogin.close} />}
    
    </>
  )
}



export default Header
