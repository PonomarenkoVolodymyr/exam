import '../assets/styles/styles.scss'
import '../assets/styles/home.scss'
import Product from './Product'
import AboutUs from './AboutUs'
import Support from './Support'
import NewsSlider from './HomeSlider/NewsSlider'
import Iridescence from './Iridescence/Iridescence'
import Footer from './Footer'
import Header from './Header'
import Hero from './Hero'



const Home = () => {   

     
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
