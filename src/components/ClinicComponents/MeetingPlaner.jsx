import { useEffect, useState } from 'react';

import CreatingMeet from '../modals/CreatingMeet';
import MeetItem from './MeetItem';
import { HiArrowUpRight } from "react-icons/hi2";
import '../../assets/styles/clinicStyles/meetingPlaner.scss';
import { getMeetingsList } from '../../services/meetingService';
import { useModal } from '../../hooks/useModal';
import MeetsModal from '../modals/MeetsModal';

const MeetingPlaner = () => {  
  const [meetings, setMeetings] = useState([]);
  const createMeetModal = useModal();
  const showListModal = useModal();

  const loadMeets = async () => {
    try {
      const data = await getMeetingsList();
      setMeetings(data);
    } catch (error) {
      console.error('Error:', error);
    } 
  };
  
  useEffect(() => {
    loadMeets();
  }, []);

  
  const handleCloseCreateModal = () => {
    createMeetModal.close();
    loadMeets(); 
  };

  return (
    <div className='meeting-container'>
      <div>
        <h3 className='title-meet'>Найближчі події</h3>
        <button className='all-meets' type='button' onClick={showListModal.open} title='Показати всі події'>
          <HiArrowUpRight className='arrow-meets' /> 
        </button>
        <div className='meet-wrap'>          
          {meetings.length === 0 ? (
            <div className='no-meets'>Подій немає</div>
          ) : (
            <ul className='meet-list'>
              {meetings.slice(0, 4).map(meeting => (
                <li key={meeting.id} className='meet-item'>
                  <MeetItem 
                    date={meeting.date}
                    time={meeting.time}
                    title={meeting.topic}
                    comment={meeting.comment}
                    id={meeting.id}
                    refreshList={loadMeets}
                  />
                </li>
              ))}
            </ul>            
          )}
          {meetings.length > 4 && (
            <div className="more-events">
              + Ще {meetings.length - 4} 
            </div>
          )}
        </div>
      </div>
      
      <button onClick={createMeetModal.open} className='btn-meet'>
        Створити подію
      </button>
      
      {createMeetModal.isOpen && <CreatingMeet onClose={handleCloseCreateModal}/>}          
      {showListModal.isOpen && <MeetsModal meetings={meetings} onClose={showListModal.close} refreshList={loadMeets}/>}          
    </div>
  );
};

export default MeetingPlaner;