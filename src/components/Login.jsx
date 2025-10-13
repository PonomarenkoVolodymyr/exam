import { useState } from 'react';
import '../assets/styles/login.scss'
import {auth} from '../firebase'
import {signInWithEmailAndPassword} from 'firebase/auth';
import { toast } from 'react-toastify';
import { Link } from 'react-router-dom';
import { handleOverlayClick } from '../helper';

const Login = ({onClose }) => {
  const [userEmail, setUserEmail]=useState('')
  const [pass, setPass]=useState('')


  const loginUser = async (e) => {
    e.preventDefault()
      try {
        const userCredential = await signInWithEmailAndPassword(
          auth, 
          userEmail, 
          pass
        );
        
        toast.success(`Вхід виконано:  ${userCredential.user.email}`);
        <Link to={'/cabinet'}></Link>
        return console.log(userCredential.user);
        
        
      } catch (error) {
        toast.error('Помилка! Перевірте коректність логіну та паролю');
        
        throw error;
      }
    };
    

  return (
    <>
    <div className='overlay' onClick={(e)=>handleOverlayClick(e, onClose)}></div>
    <div className="login-wrap">
      <h2>Вхід в систему</h2>
     
      <div className="form-wrap">
            <form className='form-login' onSubmit={loginUser}  name="login" id='login'>
                <div className="field">
                    <input onChange={(e)=>setUserEmail(e.target.value)} value={userEmail}  type="email" name="email" id="email" placeholder="" required/>
                    <label htmlFor="email">Email</label>
                </div>
                <div className="field">
                    <input onChange={(e)=>setPass(e.target.value)} value={pass} type="password" name="password" id="password" placeholder="" required/>
                    <label htmlFor="password">Пароль</label>
                </div>              
                <button type="submit" className="btn" ><span>Вхід</span></button>
            </form>
        </div>
        <button className='btn-close' onClick={onClose}></button>     
    </div>
    </>
  );
};

export default Login;
