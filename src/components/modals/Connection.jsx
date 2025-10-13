
import { toast } from 'react-toastify';
import '../../assets/styles/login.scss'
import  { useState } from 'react'
import { handleOverlayClick } from '../../helper';

const Connection = ({onClose}) => {
  const [formInProgress, setFormInProgress] = useState(false)
  const [formData, setFormData] = useState({
    institutionName: '',
    edrpou: '',
    directorName: '',
    phone: '',
    email: '',
    comment: ''
  })

  // Валідація email
  const isValidEmail = (email) => {
    const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return validEmail.test(email);
  }

  // Валідація телефона 
  const isValidPhone = (phone) => {
    const cleanPhone = phone.replace(/[^\d+]/g, ''); 
    return cleanPhone.length >= 10 && cleanPhone.length <= 13;
  }
  // Обробка змін полів ворми
  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  // Обробка відправки форми
  const handleSubmit = async (e) => {
    e.preventDefault()
    
    if (formInProgress) return
    setFormInProgress(true)

    const BOT_TOKEN = '8304509656:AAEhDG8ME06BOi1vv7RKbp2LVqw6P47v8j4'
    const CHAT_ID = '-4918528659'

    // Валібуємо поля
    if (formData.institutionName.length < 3) {
      toast.warning("Назва закладу замала, потрібно більше 3 символів")
      setFormInProgress(false)
      return
    }

    if (formData.edrpou.length < 5) {
      toast.warning("Код ЄДРПОУ замалий")
      setFormInProgress(false)
      return
    }

    if (formData.directorName.length < 3) {
      toast.warning("ПІБ керівника замале, потрібно більше 3 символів")
      setFormInProgress(false)
      return
    }

    if (!isValidPhone(formData.phone)) {
      toast.error('Введіть коректний номер телефону')
      setFormInProgress(false)
      return
    }

    if (!isValidEmail(formData.email)) {
      toast.error('Введіть коректну пошту')
      setFormInProgress(false)
      return
    }

    try {
      // Формуємо повідомлення
      const message = `
<b>Нова заявка на підключення:</b>

<b>Назва закладу:</b> ${formData.institutionName}
<b>ЄДРПОУ:</b> ${formData.edrpou}
<b>ПІБ Керівника:</b> ${formData.directorName}
<b>Телефон:</b> ${formData.phone}
<b>Email:</b> ${formData.email}
<b>Коментар:</b> ${formData.comment || 'Не вказано'}
      `.trim()

      const encodedMessage = encodeURIComponent(message)

      // Відправка в Tg
      const response = await fetch(
        `https://api.telegram.org/bot${BOT_TOKEN}/sendMessage?chat_id=${CHAT_ID}&text=${encodedMessage}&parse_mode=html`
      )

      const result = await response.json()

      if (result.ok) {
        toast.success('Заявку успішно надіслано! Ми зв\'яжемося з вами найближчим часом.')
        
        // Оновлюємо форму
        setFormData({
          institutionName: '',
          edrpou: '',
          directorName: '',
          phone: '',
          email: '',
          comment: ''
        })

        // ЗАкриваємо модалку через 2 сек після відправки
        setTimeout(() => {
          onClose()
        }, 2000)

      } else {
        toast.error('Сталася помилка при відправці. Спробуйте ще раз.')
      }

    } catch (error) {
      console.error('Error sending message:', error)
      toast.error("Сталася помилка. Перевірте з'єднання та спробуйте ще раз.")
    } finally {
      setFormInProgress(false)
    }
  }


  return (
    <>
      <div className='overlay' onClick={(e)=>handleOverlayClick(e, onClose)}></div>
      <div className="login-wrap">
        <button className='btn-close' onClick={onClose}></button>
        <h2>Надішліть нам інформацію про Ваш заклад</h2>
       
        <div className="form-wrap">
          <form className='form-login' onSubmit={handleSubmit} id="customer-info" name="customer_info">
            <div className="field">
              <input 
                type="text" 
                name="institutionName" 
                id='institutionName'
                value={formData.institutionName}
                onChange={handleInputChange}
                placeholder="" 
                required
              />
              <label htmlFor="institutionName">Назва закладу</label>
            </div>              
            <div className="field">
              <input 
                type="text" 
                name="edrpou" 
                id='edrpou'
                value={formData.edrpou}
                onChange={handleInputChange}
                placeholder="" 
                required
              />
              <label htmlFor="edrpou">ЕДРПОУ закладу</label>
            </div>              
            <div className="field">
              <input 
                type="text" 
                name="directorName"
                id='directorName'
                value={formData.directorName}
                onChange={handleInputChange}
                placeholder="" 
                required
              />
              <label htmlFor="directorName">ПІБ Керівника</label>
            </div>              
            <div className="field">
              <input 
                type="tel" 
                name="phone" 
                id='phone'
                value={formData.phone}
                onChange={handleInputChange}
                placeholder="" 
                required
              />
              <label htmlFor="phone">Телефон</label>
            </div>
            <div className="field">
              <input 
                type="email" 
                name="email"
                id='email' 
                value={formData.email}
                onChange={handleInputChange}
                placeholder="" 
                required
              />
              <label htmlFor="email">Email</label>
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
                {formInProgress ? 'Відправка...' : 'Надіслати'}
              </span>
            </button>
          </form>
        </div>
      </div>
    </>
  );
};

export default Connection