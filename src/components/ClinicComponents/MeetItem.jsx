import '../../assets/styles/clinicStyles/meetItem.scss'
import { FaRegTrashCan } from "react-icons/fa6";
import { deleteMeeting } from '../../services/meetingService';

const MeetItem = ({ date, time, title, comment, id, hendleRefreshList}) => {
  
   
  const hendleDelete = ()=>{
    deleteMeeting(id)
    hendleRefreshList()
  }

    return (
      <div className='meet-item-wrap'>
        <div className='meet-start'>
          <div className='meet-data'>{date}</div>
          <div className='meet-time'>{time}</div>
        </div>
        <hgroup className='meet-description'>
          <h3 className='meet-title'>{title}</h3>
          <p className='meet-text'>{comment || 'Без коментаря'}</p>
        </hgroup>
        <div className='meet-icon-wrap' onClick={hendleDelete}>
        <FaRegTrashCan className='meet-icon'/>
        </div>
      </div>
    );
  };

export default MeetItem
