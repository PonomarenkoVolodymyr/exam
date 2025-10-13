import '../assets/styles/home.scss'
import { Link } from 'react-router-dom'
import { useModal } from "../hooks/useModal"
import Connection from "./modals/Connection"
import { scrollToSection } from '../helper'

const Hero = () => {
    const showСonnect = useModal()  
   
  return (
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
        <a href="#product">
            <button  className='btn-roll down'
                onClick={(e) => {
                    e.preventDefault();
                    scrollToSection('product');
            }}            
            ></button>
        </a>
        {showСonnect.isOpen && <Connection onClose={showСonnect.close} />} 
    </section>
  )
}

export default Hero
