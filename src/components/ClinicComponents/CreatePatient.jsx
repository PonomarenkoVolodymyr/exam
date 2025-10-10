import { useState } from 'react'
import '../../assets/styles/clinicStyles/serch.scss'
import { toast } from 'react-toastify'

const SearchPatient = () => {
  const [patientData, setPatientData] = useState({
    firstName: '',
    secondName: '',
    birthDate: '',
    phone: '',
  })

  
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

  // Форматуємо номер телефону +38 (XXX) XXX-XX-XX
  const formatPhone = (phoneString) => {
    if (!phoneString) return ''
    
    // Удаляем все нецифровые символы
    const digitsOnly = phoneString.replace(/\D/g, '')
    
    // Если пользователь начал ввод с +38, оставляем как есть
    // Иначе форматируем по мере ввода
    let formattedPhone = ''
    
    if (digitsOnly.startsWith('38') && digitsOnly.length > 2) {
      // Если введен номер с 38 в начале
      formattedPhone = '+' + digitsOnly.substring(0, 2)
      if (digitsOnly.length > 2) formattedPhone += digitsOnly.substring(2, 5)
      if (digitsOnly.length > 5) formattedPhone += digitsOnly.substring(5, 8)
      if (digitsOnly.length > 8) formattedPhone += digitsOnly.substring(8, 10)
      if (digitsOnly.length > 10) formattedPhone += digitsOnly.substring(10, 12)
    } else {
      // Простой ввод цифр
      if (digitsOnly.length > 0) formattedPhone = digitsOnly.substring(0, 3)
      if (digitsOnly.length > 3) formattedPhone += digitsOnly.substring(3, 6)
      if (digitsOnly.length > 6) formattedPhone += digitsOnly.substring(6, 8)
      if (digitsOnly.length > 8) formattedPhone += digitsOnly.substring(8, 10)
    }
    
    return formattedPhone
  }
  // формат фон
  const handleInputChange = (e) => {
    const { name, value } = e.target
    
    if (name === 'birthDate') {
      setPatientData(prev => ({
        ...prev,
        [name]: formatDate(value)
      }))
    } else if (name === 'phone') {
      setPatientData(prev => ({
        ...prev,
        [name]: formatPhone(value)
      }))
    } else {
      setPatientData(prev => ({
        ...prev,
        [name]: value
      }))
    }
  }

  
  const handleSubmit = (e) => {
    e.preventDefault()
    
   
    if (patientData.birthDate.length !== 10) {
      toast.error('Будь ласка, введіть повну дату у форматі ДД.ММ.ГГГГ')
      return
    }
    
    
    const phoneDigits = patientData.phone.replace(/\D/g, '')
    if (phoneDigits.length < 10) {
      toast.error('Будь ласка, введіть повний номер телефону')
      return
    }
    
    console.log('Дані пацієнта:', patientData)
    
    
  }

  return (
    <div className="search-patient">
      <h3 className='title-search'>Введіть дані пацієнта</h3>
      <form onSubmit={handleSubmit} id="patient-search" name="patient-search"> 
        <div className="field">
          <input 
            type="text" 
            name="secondName" 
            value={patientData.secondName}
            onChange={handleInputChange}
            placeholder="" 
            required
          />
          <label htmlFor="secondName">Прізвище</label>
        </div>              
        <div className="field">
          <input 
            type="text" 
            name="firstName" 
            value={patientData.firstName}
            onChange={handleInputChange}
            placeholder="" 
            required
          />
          <label htmlFor="firstName">Ім'я</label>
        </div>
        <div className="field">
          <input 
            type="text" 
            name="birthDate" 
            value={patientData.birthDate}
            onChange={handleInputChange}
            placeholder="" 
            maxLength={10}
            required
          />
          <label htmlFor="birthDate">Дата народження</label>
        </div>
        <div className="field">
          <input 
            type="tel" 
            name="phone" 
            value={patientData.phone}
            onChange={handleInputChange}
            placeholder="" 
            maxLength={19}
          />
          <label htmlFor="phone">Номер телефону</label>
        </div>            
        <button 
          type="submit" 
          className="btn"
        >
          <span>Створити</span>
        </button>
      </form>
    </div>
  )
}

export default SearchPatient