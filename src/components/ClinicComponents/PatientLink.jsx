import '../../assets/styles/clinicStyles/patientLink.scss'

const PatientLink = ({patient}) => {    

  return (
    <div className="plink-container">
        <div className="plink-name">{`${patient.firstName} ${patient.secondName}`}</div>
        <div className="plink-birth">{`${patient.birthDate} р.н.`}</div>      
    </div>
  )
}

export default PatientLink
