import { useCallback, useEffect, useState } from 'react';
import '../../assets/styles/clinicStyles/patientCard.scss'
import { useModal } from '../../hooks/useModal';
import { getVisit } from '../../services/getVisits';
import CreatingVisit from '../modals/CreatingVisit';
import { toast } from 'react-toastify';
import VisitLink from './VisitLink';
import VisitDetails from '../modals/VisitDetails';

const PatientCard = () => {
    const [visitList, setVisitList] = useState([])
    const [selectedVisit, setSelectedVisit] = useState({})
    const storedPatient = sessionStorage.getItem('currentPatient');
    const patient = storedPatient ? JSON.parse(storedPatient) : null;

    const createVisitModal = useModal()
    const visitDetailsModal = useModal()
    
    const findVisit = useCallback(async () => {
      if (patient?.id) {
          try {
              const visitsData = await getVisit(patient.id); 
              setVisitList(visitsData);
          } catch (error) {
              console.error('Помилка завантаження візитів', error);
              toast.error('Помилка завантаження візитів')
          } 
      }
    }, [patient?.id]); 
    
    useEffect(() => {
      findVisit();
    }, [findVisit]); 

  const handleVisitClick = (visit) => {
    setSelectedVisit(visit);
    visitDetailsModal.open();
};
  
    return (
      <div className="patient-profile">
        <h4 className='patient-card'>Картка паціента</h4>
        <ul className="patient-info">
          <li className="p-field">
            <div className="p-title">ID:</div>
            <div className="p-value">{patient.id}</div>
          </li>
          <li className="p-field">
            <div className="p-title">Ім'я:</div>
            <div className="p-value">{`${patient.firstName} ${patient.secondName}`}</div>
          </li>
          <li className="p-field">
            <div className="p-title">Дата народження:</div>
            <div className="p-value">{patient.birthDate}</div>
          </li>
          <li className="p-field">
            <div className="p-title">Телефон:</div>
            <div className="p-value">{patient.phone}</div>
          </li>      
        </ul>
        <button className='btn-add' onClick={createVisitModal.open}>+ Візит</button>

        {visitList.length > 0 && (         
          <>
            <div className='serh-res'>Знайдено візитів: {visitList.length}</div>
            <ul className='visits-container'>
              {visitList.map((visit) => ( 
                <li key={visit.id} onClick={() => handleVisitClick(visit)}> 
                  <VisitLink visit={visit}/>
                </li>       
              ))}
            </ul>
          </>
        )}
        
        {createVisitModal.isOpen && <CreatingVisit refreshVisits={findVisit} onClose={createVisitModal.close}/>}
        {visitDetailsModal.isOpen && <VisitDetails visit={selectedVisit} onClose={visitDetailsModal.close}/>}
      </div>
    );
};

export default PatientCard