import { toast } from 'react-toastify';
import '../../assets/styles/login.scss'
import { useState } from 'react'
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { dateForDB, handleOverlayClick, timeToMinutes } from '../../helper';
import { auth, db } from '../../firebase';

const MeetingModal = ({ onClose }) => {
  const [formInProgress, setFormInProgress] = useState(false)
  const [formData, setFormData] = useState({
    date: '',
    time: '',
    topic: '',
    comment: ''    
  })
 
  // Функция для форматирования даты в ДД.ММ.ГГГГ
  const formatDate = (dateString) => {
    if (!dateString) return ''
    
    const digitsOnly = dateString.replace(/\D/g, '')
    
    let formattedDate = ''
    
    if (digitsOnly.length > 0) {
      formattedDate = digitsOnly.substring(0, 2)
    }
    if (digitsOnly.length >= 3) {
      formattedDate += '.' + digitsOnly.substring(2, 4)
    }
    if (digitsOnly.length >= 5) {
      formattedDate += '.' + digitsOnly.substring(4, 8)
    }
    
    return formattedDate
  }

  // Функция для форматирования времени в ЧЧ:ХХ
  const formatTime = (timeString) => {
    if (!timeString) return ''
    
    const digitsOnly = timeString.replace(/\D/g, '')
    
    let formattedTime = ''
    
    if (digitsOnly.length > 0) {
      formattedTime = digitsOnly.substring(0, 2)
    }
    if (digitsOnly.length >= 3) {
      formattedTime += ':' + digitsOnly.substring(2, 4)
    }
    
    return formattedTime
  }

  // Валидация времени (ЧЧ:ХХ формат)
  const isValidTime = (time) => {
    const timeRegex = /^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/;
    return timeRegex.test(time);
  }

  // Валидация даты (ДД.ММ.ГГГГ формат)
  const isValidDate = (date) => {
    const dateRegex = /^(0[1-9]|[12][0-9]|3[01])\.(0[1-9]|1[0-2])\.\d{4}$/;
    return dateRegex.test(date);
  }

  // Обработчик изменения полей формы
  const handleInputChange = (e) => {
    const { name, value } = e.target
    
    if (name === 'date') {
      setFormData(prev => ({
        ...prev,
        [name]: formatDate(value)
      }))
    } else if (name === 'time') {
      setFormData(prev => ({
        ...prev,
        [name]: formatTime(value)
      }))
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: value,
      }))
    }
  }

  //---------------------------------
  const sendMeetingToDB = async (data) => {
    try {
      // Перевірка авторизації
      if (!auth.currentUser) {
        throw new Error('Користувач не авторизований');
      }

      // Збираємо данні для відправки 
      const meetingData = {
        ...data,
        userId: auth.currentUser.uid, 
        createdAt: serverTimestamp(),
        sortDate: dateForDB(data.date),     
        sortTime: timeToMinutes(data.time), 
      };  

      // Надсилаємо данні в колекцію 'meetings'
      const docRef = await addDoc(collection(db, 'meetings'), meetingData);
      
      toast.success('Подія успішно створена');
      
      return {
        success: true,
        id: docRef.id,
        message: 'Зустріч успішно створена'
      };
      
    } catch (error) {
      console.error('Помилка при створенні зустрічі:', error);
      throw error;    
    }
  };

  // Обработчик отправки формы
  const handleSubmit = async (e) => {
    e.preventDefault(); // ← ВАЖНО!
    
    if (formInProgress) return;
    setFormInProgress(true);

    // Валидация полей
    if (!isValidDate(formData.date)) {
      toast.error("Введіть коректну дату у форматі ДД.ММ.ГГГГ");
      setFormInProgress(false);
      return;
    }

    if (!isValidTime(formData.time)) {
      toast.error("Введіть коректний час у форматі ЧЧ:ХХ");
      setFormInProgress(false);
      return;
    }

    if (formData.topic.length < 3) {
      toast.error("Тема зустрічі замала, потрібно більше 3 символів");
      setFormInProgress(false);
      return;
    }

    try {
      const result = await sendMeetingToDB(formData);
      
      if (result.success) {
        // Очищаем форму
        setFormData({
          date: '',
          time: '',
          topic: '',
          comment: ''         
        });

        // Закрываем модалку через 2 секунды после отправки
        setTimeout(() => {
          onClose();
        }, 2000);
      }
      
    } catch (error) {
      console.error('Error:', error);
      toast.error("Сталася помилка. Спробуйте ще раз.");
    } finally {
      setFormInProgress(false);
    }
  };

 

  return (
    <>
      <div className='overlay' onClick={(e)=>handleOverlayClick(e, onClose)}></div>
      <div className="login-wrap">
        <button className='btn-close' onClick={onClose}></button>
        <h2>Створення нової зустрічі</h2>
       
        <div className="form-wrap">
          <form onSubmit={handleSubmit} id="meeting-form" name="meeting_form">
            <div className="field">
              <input 
                type="text" 
                name="date" 
                id='date'
                value={formData.date}
                onChange={handleInputChange}
                placeholder="" 
                maxLength={10}
                required
              />
              <label htmlFor="date">Дата</label>
            </div>
            <div className="field">
              <input 
                type="text" 
                name="time"
                id='time' 
                value={formData.time}
                onChange={handleInputChange}
                placeholder="" 
                maxLength={5}
                required
              />
              <label htmlFor="time">Час</label>
            </div>
            <div className="field">
              <input 
                type="text" 
                name="topic"
                id='topic' 
                value={formData.topic}
                onChange={handleInputChange}
                placeholder="" 
                required
              />
              <label htmlFor="topic">Тема зустрічі</label>
            </div>
            <div className="field">
              <input 
                type="text" 
                name="comment"
                id='comment' 
                value={formData.comment}
                onChange={handleInputChange}
                placeholder="" 
              />
              <label htmlFor="comment">Коментар</label>
            </div>            
            <button 
              type="submit" 
              className="btn"
              disabled={formInProgress}
            >
              <span>
                {formInProgress ? 'Створення...' : 'Створити зустріч'}
              </span>
            </button>
          </form>
        </div>
      </div>
    </>
  );
};

export default MeetingModal;