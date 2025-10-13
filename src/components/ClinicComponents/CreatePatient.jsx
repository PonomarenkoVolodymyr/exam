import { useState } from 'react'
import '../../assets/styles/clinicStyles/serch.scss'
import { toast } from 'react-toastify'
import { addPatient } from '../../services/crearePatientService'

const SearchPatient = () => {
  const [patientData, setPatientData] = useState({
    firstName: '',
    secondName: '',
    birthDate: '',
    phone: '',
  })
  const [formInProgress, setFormInProgress] = useState(false)
  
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

  
  const formatPhone = (phoneString) => {
    if (!phoneString) return ''
    
   
    const digitsOnly = phoneString.replace(/\D/g, '')
    
   
    let formattedPhone = ''
    
    if (digitsOnly.startsWith('38') && digitsOnly.length > 2) {
      
      formattedPhone = '+' + digitsOnly.substring(0, 2)
      if (digitsOnly.length > 2) formattedPhone += digitsOnly.substring(2, 5)
      if (digitsOnly.length > 5) formattedPhone += digitsOnly.substring(5, 8)
      if (digitsOnly.length > 8) formattedPhone += digitsOnly.substring(8, 10)
      if (digitsOnly.length > 10) formattedPhone += digitsOnly.substring(10, 12)
    } else {
     
      if (digitsOnly.length > 0) formattedPhone = digitsOnly.substring(0, 3)
      if (digitsOnly.length > 3) formattedPhone += digitsOnly.substring(3, 6)
      if (digitsOnly.length > 6) formattedPhone += digitsOnly.substring(6, 8)
      if (digitsOnly.length > 8) formattedPhone += digitsOnly.substring(8, 10)
    }
    
    return formattedPhone
  }
 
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

  
  const handleSubmit = async (e) => {
    e.preventDefault()
    
    if (formInProgress) return
    setFormInProgress(true)
   
    
    if (patientData.birthDate.length !== 10) {
      toast.error('Будь ласка, введіть повну дату у форматі ДД.ММ.ГГГГ')
      setFormInProgress(false)
      return
    }
    
    const phoneDigits = patientData.phone.replace(/\D/g, '')
    if (phoneDigits.length < 10) {
      toast.error('Будь ласка, введіть повний номер телефону')
      setFormInProgress(false)
      return
    }

    try {
      
      const result = await addPatient(patientData)
      
      if (result.success) {
      
        setPatientData({
          firstName: '',
          secondName: '',
          birthDate: '',
          phone: '',
        })     
      }
      
    } catch (error) {
      console.error('Error adding patient:', error)
      toast.error("Сталася помилка. Спробуйте ще раз.")
    } finally {
      setFormInProgress(false)
    }
  }

  return (
    <div className="search-patient">
      <h3 className='title-search'>Введіть дані пацієнта</h3>
      <form class="search-form" onSubmit={handleSubmit} id="patient-search" name="patient-search"> 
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
        <div className="field">
          <input 
            type="tel" 
            name="phone" 
            id="phone" 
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