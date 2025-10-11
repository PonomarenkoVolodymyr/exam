import '../../assets/styles/clinicStyles/meetItem.scss'
import { FaRegTrashCan } from "react-icons/fa6";
import { deleteMeeting } from '../../services/meetingService';

const MeetItem = ({ date, time, title, comment, id, refreshList, showFullText= false}) => {
  
   
  const hendleDelete = ()=>{
    deleteMeeting(id)
    refreshList()
  }

    return (
      <div className='meet-item-wrap'>
        <div className='meet-start'>
          <div className='meet-data'>{date}</div>
          <div className='meet-time'>{time}</div>
        </div>
        <div className='meet-description'>
          <h3 className={`meet-title ${showFullText ? 'meet-title--full' : ''}`}>
            {title}
          </h3>
          <div className={`meet-text ${showFullText ? 'meet-text--full' : ''}`}>
            {comment}
          </div>
        </div>
        <div className='meet-icon-wrap' onClick={hendleDelete}>
        <FaRegTrashCan className='meet-icon'/>
        </div>
      </div>
    );
  };

export default MeetItem


