import '../assets/styles/footer.scss'
import { FaFacebook } from "react-icons/fa6";
import { BsTwitterX } from "react-icons/bs";
import { IoLogoYoutube } from "react-icons/io5";
import { Link } from 'react-router-dom';
import logo from '../assets/img/logo.webp'

const Footer = () => {
  return (
    <footer>
            <div >
                <div className="footer-wrap">
                    <div className="footer-row">
                        <div className="logo-wrap">
                            <a className='logo-link' href="#">
                                <img className='img-footer' src={logo} alt="logo" title="logo"/>
                            </a>
                        </div>
                        <div className='contacts'>
                        <div className="contacts-title">
                            Зв'язатися з нами
                        </div>
                          <div className='phone-number'>
                            <a href="tel:380993781520">+38 (099) 378 15 20</a>
                          </div>
                          <div className='phone-number'>
                            <a href="tel:380673781520">+38 (067) 378 15 20</a>
                          </div>
                        </div>
                        <div className="footer-socials">
                            <ul className="socials-list">                               
                                <li>
                                  <Link href="https://www.facebook.com/" target='_blank' rel='noopener noreferrer'>
                                    <FaFacebook/>
                                  </Link>
                                </li>
                                <li>
                                  <Link href="https://x.com/" target='_blank' rel='noopener noreferrer'>
                                    <BsTwitterX/>
                                  </Link>
                                </li>
                                <li>
                                  <Link href="https://www.youtube.com/" target='_blank' rel='noopener noreferrer'>
                                    <IoLogoYoutube/>
                                  </Link>
                                </li>
                            </ul>
                        </div>
                    </div>
                    <div className="rihghts">Copyrights © 2025 NewMis</div>
                </div>
            </div>
        </footer>
  )
}

export default Footer
