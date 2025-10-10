// components/MeetingPlaner/MeetingPlaner.jsx
import { useEffect, useState } from 'react';

import CreatingMeet from '../modals/CreatingMeet';
import MeetItem from './MeetItem';
import { HiArrowUpRight } from "react-icons/hi2";
import '../../assets/styles/clinicStyles/meetingPlaner.scss';
import { getMeetingsList } from '../../services/meetingService';

const MeetingPlaner = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [meetings, setMeetings] = useState([]);


  // Простая загрузка без хука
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

  const handleOpenModal = () => {
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    loadMeets()
  }; 

  const hendleRefreshList = ()=>{
    loadMeets()
  }


  return (
    <div className='meeting-container'>
      <div>
        <h3 className='title-meet'>Найближчі події</h3>
        <div className='all-meets' title='Показати всі події'>
          <HiArrowUpRight className='arrow-meets'/> 
        </div>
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
                    hendleRefreshList={hendleRefreshList}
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
      
      <button onClick={handleOpenModal} className='btn-meet'>
        Створити подію
      </button>
      
      {isModalOpen && <CreatingMeet onClose={handleCloseModal}/>}          
    </div>
  );
};

export default MeetingPlaner;