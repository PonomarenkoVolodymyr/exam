import React, { useState } from 'react'
import Login from './Login'
import '../assets/styles/styles.scss'
import '../assets/styles/home.scss'
import logo from '../assets/img/logo.webp'
import { NavLink } from 'react-router-dom'
import Product from './modals/Product'
import AboutUs from './modals/AboutUs'
import Support from './modals/Support'
import Connection from './modals/Connection'
import NewsSlider from './HomeSlider/NewsSlider'

const Home = () => {
  const [showLogin, setShowLogin] = useState(false)
  const [showСonnect, setShowConnect] = useState(false)
  const [activeModal, setActiveModal] = useState('')
  

  const handleLoginClick = () => {
    setShowLogin(true)
  }

  const handleCloseLogin = () => {
    setShowLogin(false)
  }
  const handleConnectClick = () => {
    setShowConnect(true)
  }

  const handleCloseConnect = () => {
    setShowConnect(false)
  }

  const handleModalOpen = (modalName) => {
    setActiveModal(modalName)
  }

  const handleModalClose = () => {
    setActiveModal(null)
  }
  return (
    <div className='container'>
      <header>
        <div className='logo-wrap'>
            <a href="#">
            <img src={logo} alt="logo" />
            </a>             
        </div>        
        <ul className='nav'>
            <li onClick={()=>handleModalOpen('product')}>Продукт</li>
            <li onClick={()=>handleModalOpen('about')}>Про нас</li>
            <li onClick={()=>handleModalOpen('support')}>Підтримка</li>
        </ul>
        <button className='btn'  type='button' onClick={handleLoginClick} title='Вхід в систему'>
            Увійти
        </button>
      </header>
      <main>
        <hgroup>
            <h1>Революціонізуйте <span>ефективність</span> охорони здоров'я завдяки інноваційним технологіям</h1>
            <p className='sub-title'>Керуйте всіма процесами завдяки нашій простій і комплексній системі</p>
        </hgroup>
        <div className='button-group'>
            <button className='btn' onClick={handleConnectClick} type='button' title='Надіслати заявку на підключення'>
                Підключитись
            </button>
            <NavLink className='btn' to={'https://www.youtube.com/channel/UCWEiuvYhi7CByHLjihqn0mw'} target='blank_'  title='Перейти до навчальних матеріалів на YouTube'>Навчальні матеріали</NavLink>           
        </div>
      </main>
      <NewsSlider/>
      {activeModal === 'product' && <Product onClose={handleModalClose} />}
      {activeModal === 'about' && <AboutUs onClose={handleModalClose} />}
      {activeModal === 'support' && <Support onClose={handleModalClose} />}
      {showLogin && <Login onClose={handleCloseLogin} />}
      {showСonnect && <Connection onClose={handleCloseConnect} />}
      
    </div>
  )
}

export default Home
