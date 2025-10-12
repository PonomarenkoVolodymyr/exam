import Login from './Login'
import '../assets/styles/styles.scss'
import '../assets/styles/home.scss'
import logo from '../assets/img/logo.webp'
import { Link, NavLink } from 'react-router-dom'
import Product from './modals/Product'
import AboutUs from './modals/AboutUs'
import Support from './modals/Support'
import Connection from './modals/Connection'
import NewsSlider from './HomeSlider/NewsSlider'
import { useModal } from '../hooks/useModal'
import Iridescence from './Iridescence/Iridescence'



const Home = () => {   
  const showLogin = useModal()
  const showСonnect = useModal()  

     
  return (
<>
    
    <div className='bg'>
      <div className='iridescence-container'>  
          <Iridescence
                    
            mouseReact={true}
            amplitude={1}
            speed={1}
          />
      </div>
  </div>
    <div className='container'>     
      <header>
        <div className='logo-wrap'>
             <Link to={'/'}> <img src={logo} alt="logo" /></Link>            
        </div>        
        <ul className='nav'>
            <li><NavLink to={'product'}>Продукт</NavLink></li>
            <li><NavLink>Про нас</NavLink></li>
            <li><NavLink>Підтримка</NavLink></li>
            <li><NavLink>Новини</NavLink></li>
        </ul>
        <button className='btn-login'  type='button' onClick={showLogin.open} title='Вхід в систему'>
            Вхід
        </button>
      </header>
      <main>
      <section id='hero'>
          <div className='hero-content'>
              <div className='hero-title'>
                <h1>Революціонізуйте <span>ефективність</span> охорони здоров'я завдяки інноваційним технологіям</h1>
                <p className='sub-title'>Керуйте всіма процесами завдяки нашій простій і комплексній системі</p>
              </div>
              <div className='button-group'>
                <button className='btn-home group' onClick={showСonnect.open} type='button' title='Надіслати заявку на підключення'>
                  Підключитись
                </button>
                <Link className='btn-home group' to={'https://www.youtube.com/channel/UCWEiuvYhi7CByHLjihqn0mw'} target='blank_' title='Перейти до навчальних матеріалів на YouTube'>
                  Навчальні матеріали
                </Link>           
              </div>
            </div>
          <button className='btn-roll down'></button>
        </section>
        <section id='product'>
          <Product />        
        </section>
        <section  id='about'>
          <AboutUs />
        </section>
        <section  id='news'>
          <NewsSlider/>
        </section>
        <section id='support'>
          <Support />
        </section>
     
      
        
      </main>
    



      {showLogin.isOpen && <Login onClose={showLogin.close} />}
      {showСonnect.isOpen && <Connection onClose={showСonnect.close} />}
     
      
    </div>
  </>
  )
}

export default Home
