import '../assets/styles/styles.scss'
import '../assets/styles/home.scss'
import { Link } from 'react-router-dom'
import Product from './Product'
import AboutUs from './AboutUs'
import Support from './Support'
import Connection from './modals/Connection'
import NewsSlider from './HomeSlider/NewsSlider'
import { useModal } from '../hooks/useModal'
import Iridescence from './Iridescence/Iridescence'
import Footer from './Footer'
import Header from './Header'
import Hero from './Hero'



const Home = () => {   
 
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
      <Header/>
      <main>
        <Hero/>
      {/* <section id='hero'>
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
            <a href="#product">
               <button className='btn-roll down'></button>
            </a>

        </section> */}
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
      <Footer/>     
    </div>
  </>
  )
}

export default Home
