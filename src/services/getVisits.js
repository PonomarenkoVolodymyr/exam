import { toast } from "react-toastify";
import { db, auth } from "../firebase";
import { 
  collection, 
  getDocs, 
  query, 
  where, 
  orderBy 
} from "firebase/firestore";


export const getVisit = async (patientId) => {
  try {
    // Перевірка авторизації
    if (!auth.currentUser) {
      throw new Error("Користувач не авторизований");
    }

    const userId = auth.currentUser.uid;

    // Формуємо запит: шукаємо всі візити цього пацієнта
    const q = query(
      collection(db, "visits"),
      where("userId", "==", userId),
      where("patientId", "==", patientId),
      orderBy("sortDate", "desc") 
    );

    const querySnapshot = await getDocs(q);
    const visits = [];

    querySnapshot.forEach((doc) => {
      visits.push({
        id: doc.id,
        ...doc.data(),
      });
    });

    return visits;

  } catch (error) {
    console.error("Помилка при завантаженні візитів:", error);
    toast.error("Не вдалося завантажити візити");
    throw error;
  }
};
