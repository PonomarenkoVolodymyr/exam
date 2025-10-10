import { useEffect, useState } from 'react';
import docPic from'../assets/img/doctor.webp'
import '../assets/styles/doctorInfo.scss'
import { auth } from '../firebase';

const DoctorInfo = () => {
  const [userName, setUserName] = useState('');

  useEffect(() => {
    // Проверяем текущего пользователя
    const user = auth.currentUser;
    if (user && user.displayName) {
      setUserName(user.displayName);
    } else {
      setUserName(user.email);
    }
  }, []);
  return (
    <div className='doctor-info-wrap'> 
        <div className='doc-info'>
          <div className='doc-pic'>
            <img className='doc-img' src={docPic} alt="doctor avatar" />
          </div>
          <div className='doc'>
            <p className='position'>Лікар</p>
            <p className='doc-email'>{userName}</p>
          </div>
        </div>             
      </div>  
  )
}

export default DoctorInfo
