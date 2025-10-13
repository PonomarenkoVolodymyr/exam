import logo from '../assets/img/logo-2.webp'
import { useModal } from '../hooks/useModal'
import '../assets/styles/home.scss'
import Login from './Login'
import { scrollToSection } from '../helper'

const Header = () => {
    const showLogin = useModal()  

    const handleLogoClick = (e) => {
        e.preventDefault();
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    };

    return (
        <>
            <header>
                <div className='logo-wrap'>
                    <a href='#' onClick={handleLogoClick}>
                        <img className='header-logo' src={logo} alt="logo" />
                    </a>            
                </div>        
                <ul className='nav'>
                    <li>
                        <a 
                            className='nav-title' 
                            href='#product'
                            onClick={(e) => {
                                e.preventDefault();
                                scrollToSection('product');
                            }}
                        >
                            Продукт
                        </a>
                    </li>
                    <li>
                        <a 
                            className='nav-title' 
                            href='#about'
                            onClick={(e) => {
                                e.preventDefault();
                                scrollToSection('about');
                            }}
                        >
                            Про нас
                        </a>
                    </li>
                    <li>
                        <a 
                            className='nav-title' 
                            href='#news'
                            onClick={(e) => {
                                e.preventDefault();
                                scrollToSection('news');
                            }}
                        >
                            Новини
                        </a>
                    </li>
                    <li>
                        <a 
                            className='nav-title' 
                            href='#support'
                            onClick={(e) => {
                                e.preventDefault();
                                scrollToSection('support');
                            }}
                        >
                            Підтримка
                        </a>
                    </li>
                </ul>
                <button className='btn-login' type='button' onClick={showLogin.open} title='Вхід в систему'>
                    Вхід
                </button>
            </header>     
            {showLogin.isOpen && <Login onClose={showLogin.close} />}
        </>
    )
}

export default Header