import { toast } from 'react-toastify'
import { useState } from 'react'
import '../../assets/styles/clinicStyles/serch.scss'
import { findPatient } from '../../services/findPatientService'
import PatientLink from './PatientLink'
import { Link } from 'react-router-dom'


const SearchPatient = () => {
  
  const [patientData, setPatientData] = useState({
    firstName: '',
    secondName: '',
    birthDate: '',
  })
  const [searchResults, setSearchResults] = useState([])

  const formatDate = (dateString) => {
    if (!dateString) return ''
    const digitsOnly = dateString.replace(/\D/g, '')
    let formattedDate = ''
    if (digitsOnly.length > 0) formattedDate = digitsOnly.substring(0, 2)
    if (digitsOnly.length >= 3) formattedDate += '.' + digitsOnly.substring(2, 4)
    if (digitsOnly.length >= 5) formattedDate += '.' + digitsOnly.substring(4, 8)
    return formattedDate
  }

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setPatientData(prev => ({
      ...prev,
      [name]: name === 'birthDate' ? formatDate(value) : value
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (patientData.birthDate.length !== 10) {
      toast.error('Будь ласка, введіть повну дату у форматі ДД.ММ.РРРР')
      return
    }

    try {
      const results = await findPatient(patientData)
      setSearchResults(results)
      console.log('Результати пошуку:', results)
    } catch (error) {
      console.error(error)
    }
  }

  // Запис пацієнта в сешнстор
  
  const patientToStorege = (curPat)=>{
    sessionStorage.setItem('currentPatient', JSON.stringify(curPat));
  }
 
 
  return (
    <div className="search-patient">
      <h3 className='title-search'>Введіть дані пацієнта</h3>
      <form className='search-form ' onSubmit={handleSubmit} id="patient-search" name="patient-search"> 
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
        <button type="submit" className="btn">
          <span>Пошук</span>
        </button>
      </form>

      {searchResults.length > 0 && (
        <>
          <div className='serh-res'>Знайдено</div>
          {searchResults.map((patient) => (
             <Link 
             to={`/cabinet/clinic/patient/${patient.id}`}
             key={patient.id}
             className="patient-link"
             onClick={patientToStorege(patient)}
           >
             <PatientLink patient={patient} />
           </Link>
          ))}
        </>
      )}
       
    </div>
  )
}

export default SearchPatient
