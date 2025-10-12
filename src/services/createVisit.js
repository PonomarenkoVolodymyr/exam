import { db, auth } from "../firebase";
import { 
  collection, 
  addDoc, 
  serverTimestamp 
} from "firebase/firestore";

import { dateForDB } from "../helper";

export const createVisit = async (visitData, patientId) => {
  try {
    
    if (!auth.currentUser) {
      throw new Error("Користувач не авторизований");
    }

    const userId = auth.currentUser.uid;

    // Формування даних для відправки
    const visitToSave = {
      ...visitData,
      userId,
      patientId, 
      createdAt: serverTimestamp(),
      sortDate: dateForDB(visitData.date),      
    };

    // Відправка даних в колецію visits
    const docRef = await addDoc(collection(db, "visits"), visitToSave);    

    return {
      success: true,
      id: docRef.id,
      message: "Візит успішно створено",
    };
  } catch (error) {
    console.error("Помилка при створенні візиту:", error);    
    throw error;
  }
};
