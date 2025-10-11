import { useState } from 'react'
import '../../assets/styles/clinicStyles/serch.scss'
import { toast } from 'react-toastify'

const SearchPatient = () => {
  const [patientData, setPatientData] = useState({
    firstName: '',
    secondName: '',
    birthDate: '',
  })

  // Форматуємо поле дати:
  const formatDate = (dateString) => {
    if (!dateString) return ''
    
    // Ігноруємо символи крім цифр
    const digitsOnly = dateString.replace(/\D/g, '')
    
    let formattedDate = ''
    
    // Форматування поля дати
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

  // Обробка інпутів
  const handleInputChange = (e) => {
    const { name, value } = e.target    
    if (name === 'birthDate') {     
      setPatientData(prev => ({
        ...prev,
        [name]: formatDate(value)
      }))
    } else {     
      setPatientData(prev => ({
        ...prev,
        [name]: value
      }))
    }
  }

  //Обробка форми
  const handleSubmit = (e) => {
    e.preventDefault()
    
    // Валидация даты (должна быть полной)
    if (patientData.birthDate.length !== 10) {
      toast.error('Будь ласка, введіть повну дату у форматі ДД.ММ.ГГГГ')
      return
    }
    
    console.log('Дані пацієнта:', patientData)
    
    // Здесь будет запрос к API или обработка данных
    // Например: searchPatient(patientData)
  }

  return (
    <div className="search-patient">
      <h3 className='title-search'>Введіть дані пацієнта</h3>
      <form onSubmit={handleSubmit} id="patient-search" name="patient-search"> 
        <div className="field">
          <input 
            type="text" 
            name="secondName" 
            id="secondName" 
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
            id="firstName" 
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
            id="birthDate" 
            value={patientData.birthDate}
            onChange={handleInputChange}
            placeholder="" 
            maxLength={10}
            required
          />
          <label htmlFor="birthDate">Дата народження</label>
        </div>            
        <button 
          type="submit" 
          className="btn"
        >
          <span>Пошук</span>
        </button>
      </form>
    </div>
  )
}

export default SearchPatient