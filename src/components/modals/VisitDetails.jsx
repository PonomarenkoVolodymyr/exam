import { handleOverlayClick } from "../../helper";
import '../../assets/styles/clinicStyles/detailVisit.scss'


const VisitDetails = ({visit, onClose}) => {
return (
    <>
  <div className="overlay" onClick={(e)=>handleOverlayClick(e, onClose)}></div>
  <div className="det-visit-wrap">    
    <button className="btn-close" onClick={onClose}></button>
    <h2>Взаємодія від {visit.date}</h2>
   
    <ul className="visist-info">
      <li className="info-row">
        <div className="info-title">Скарги:</div>
        <div className="info-value">{visit.complaint}</div>
      </li>
      <li className="info-row">
        <div className="info-title">Діагноз:</div>
        <div className="info-value">{visit.diagnos}</div>
      </li>
      <li className="info-row">
        <div className="info-title">Призначення:</div>
        <div className="info-value">{visit.appointment}</div>
      </li>             
    </ul>    
  </div>
</>
  );
}

export default VisitDetails
