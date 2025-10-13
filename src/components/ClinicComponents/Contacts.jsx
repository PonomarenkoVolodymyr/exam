import '../../assets/styles/clinicStyles/contacts.scss'
import { Link } from 'react-router-dom'
import { FaFacebook } from "react-icons/fa6";
import { BsTwitterX } from "react-icons/bs";
import { IoLogoYoutube } from "react-icons/io5";

const Contacts = () => {
  return (
    <footer className='contact'>
    <div >
        <div className="footer-wrap">
            <div className="footer-row contacts">                
                <div className='contacts'>
                    <div className="contacts-title">
                        Технічна підтримка:
                    </div>
                  <div className='phone-number'>
                    <a href="tel:380993781520">+38 (099) 378 15 20</a>
                  </div>
                  <div className='phone-number'>
                    <a href="tel:380673781520">+38 (067) 378 15 20</a>
                  </div>
                </div>
                <div className='contacts'>
                    <div className="contacts-title">
                        Гаряча лінія НСЗУ
                    </div>
                  <div className='phone-number'>
                    <a href="tel:1677">16-77</a>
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
        </div>
    </div>
</footer>
  )
}

export default Contacts
