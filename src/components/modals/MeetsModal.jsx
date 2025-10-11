
import '../../assets/styles/clinicStyles/meetsModal.scss'
import { handleOverlayClick } from '../../helper'
import MeetItem from '../ClinicComponents/MeetItem'

const MeetsModal = ({onClose, meetings = [], refreshList}) => {
    const hasMeetings = Array.isArray(meetings) && meetings.length > 0;    

    return (
        <>
            <div className='overlay' onClick={(e)=>handleOverlayClick(e, onClose)}></div>
            <div className="wrap">
                <h3>Всі події</h3>
                <div className="meet-list-container"> 
                {!hasMeetings ? (
            <div className="no-meets">Подій немає</div>
          ) : (  
                    <ul className='meet-list'>
                    {meetings.map(meeting => (
                        <li key={meeting.id} className='meet-item'>
                            <MeetItem 
                                date={meeting.date}
                                time={meeting.time}
                                title={meeting.topic}
                                comment={meeting.comment}
                                id={meeting.id}
                                refreshList={refreshList}
                                showFullText = {true}
                            />
                        </li>
                        ))}
                    </ul>  )}
                </div>          
            <   button className='btn-close' onClick={onClose}></button>     
            </div>
            
        
        </>
      )
    }

export default MeetsModal
