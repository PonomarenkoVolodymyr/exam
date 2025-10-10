import { toast } from 'react-toastify';
import { db, auth } from '../firebase';
import { collection, deleteDoc, doc, getDocs, query, where, /*orderBy*/ } from 'firebase/firestore';

export const getMeetingsList = async () => {
  try {    
    if (!auth.currentUser) {
      throw new Error('Користувач не авторизований');
    }

    const userId = auth.currentUser.uid;
    
    // Створююємо запит 'meetings'
    const q = query(
      collection(db, 'meetings'),
      where('userId', '==', userId), // сортуємо тільки зустрічі користувача
    //   orderBy('sortDate', 'asc'),    // оразу сортуємо ФаєрБейс дозволяє це
    //   orderBy('sortTime', 'asc')     // сортуємо по часу
    );

    // Робимо запрос до фаєрбейс
    const querySnapshot = await getDocs(q);
    
   
    const meetingsList = [];
    
    querySnapshot.forEach((doc) => {
      meetingsList.push({
        id: doc.id, // ID документа
        ...doc.data() // всі інші данні
      });
    });

    return meetingsList;
    
  } catch (error) {
    toast.error('Помилка при завантаженні зустрічей:', error);
    throw error;
  }
};



export const deleteMeeting = async (meetingId) => {
  try {
    await deleteDoc(doc(db, 'meetings', meetingId));
    toast.success('Зустріч успішно видалена');  
    return { success: true, message: 'Зустріч видалена' };
  } catch (error) {
    console.error('Помилка при видаленні зустрічі:', error);
    toast.error('Помилка при видаленні зустрічі');
    throw error;
  }
};