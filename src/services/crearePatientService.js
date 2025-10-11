import { toast } from 'react-toastify';
import { db, auth } from '../firebase';
import { 
  collection, 
  addDoc, 
  getDocs, 
  query, 
  where, 
  deleteDoc, 
  doc,
  serverTimestamp 
} from 'firebase/firestore';

export const addPatient = async (patientData) => {
  try {    
    if (!auth.currentUser) {
      throw new Error('Користувач не авторизований');
    }

    const userId = auth.currentUser.uid;
    
   
    const patientToSave = {
      ...patientData,
      userId: userId,
      createdAt: serverTimestamp(),
     
    };

    
    const docRef = await addDoc(collection(db, 'patients'), patientToSave);
    
    toast.success('Пацієнта успішно додано');
    
    return {
      success: true,
      id: docRef.id,
      message: 'Пацієнта успішно створено'
    };
    
  } catch (error) {
    console.error('Помилка при додаванні пацієнта:', error);
    toast.error('Помилка при додаванні пацієнта');
    throw error;
  }
};

export const getPatientsList = async () => {
  try {    
    if (!auth.currentUser) {
      throw new Error('Користувач не авторизований');
    }

    const userId = auth.currentUser.uid;
    
   
    const q = query(
      collection(db, 'patients'),
      where('userId', '==', userId)
    );

    const querySnapshot = await getDocs(q);
    
    const patientsList = [];
    
    querySnapshot.forEach((doc) => {
      patientsList.push({
        id: doc.id,
        ...doc.data()
      });
    });

    return patientsList;
    
  } catch (error) {
    toast.error('Помилка при завантаженні пацієнтів:', error);
    throw error;
  }
};

export const deletePatient = async (patientId) => {
  try {
    await deleteDoc(doc(db, 'patients', patientId));
    toast.success('Пацієнта успішно видалено');  
    return { success: true, message: 'Пацієнта видалено' };
  } catch (error) {
    console.error('Помилка при видаленні пацієнта:', error);
    toast.error('Помилка при видаленні пацієнта');
    throw error;
  }
};

export const searchPatients = async (searchData) => {
  try {
    if (!auth.currentUser) {
      throw new Error('Користувач не авторизований');
    }

    const userId = auth.currentUser.uid;
    
   
    let q = query(
      collection(db, 'patients'),
      where('userId', '==', userId)
    );

    const querySnapshot = await getDocs(q);
    
    const allPatients = [];
    querySnapshot.forEach((doc) => {
      allPatients.push({
        id: doc.id,
        ...doc.data()
      });
    });

   
    const filteredPatients = allPatients.filter(patient => {
      const matchesSecondName = !searchData.secondName || 
        patient.secondName.toLowerCase().includes(searchData.secondName.toLowerCase());
      
      const matchesFirstName = !searchData.firstName || 
        patient.firstName.toLowerCase().includes(searchData.firstName.toLowerCase());
      
      const matchesBirthDate = !searchData.birthDate || 
        patient.birthDate === searchData.birthDate;
      
      const matchesPhone = !searchData.phone || 
        patient.phone.includes(searchData.phone.replace(/\D/g, ''));

      return matchesSecondName && matchesFirstName && matchesBirthDate && matchesPhone;
    });

    return filteredPatients;
    
  } catch (error) {
    console.error('Помилка при пошуку пацієнтів:', error);
    toast.error('Помилка при пошуку пацієнтів');
    throw error;
  }
};