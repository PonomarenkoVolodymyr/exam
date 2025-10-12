import '../../assets/styles/clinicStyles/patientLink.scss'

const VisitLink = ({visit}) => {

    return (
        <div className="plink-container">
            <div className="plink-name">{visit.date}</div>
            <div className="plink-birth">{` Діагноз: ${visit.diagnos}`}</div>      
        </div>
      )
}

export default VisitLink
