import { toast } from 'react-toastify'
import { db, auth } from '../firebase'
import { 
  collection, 
  getDocs, 
  query, 
  where 
} from 'firebase/firestore'

export const findPatient = async (searchData) => {
  try {
    if (!auth.currentUser) {
      throw new Error('Користувач не авторизований')
    }

    const userId = auth.currentUser.uid

    // 🔍 створюємо запит у Firebase
    const q = query(
      collection(db, 'patients'),
      where('userId', '==', userId),
      where('firstName', '==', searchData.firstName.trim()),
      where('secondName', '==', searchData.secondName.trim()),
      where('birthDate', '==', searchData.birthDate.trim())
    )

    const querySnapshot = await getDocs(q)

    if (querySnapshot.empty) {
      toast.info('Пацієнта не знайдено')
      return []
    }

    const results = []
    querySnapshot.forEach((doc) => {
      results.push({
        id: doc.id,
        ...doc.data()
      })
    })

    toast.success(`Знайдено ${results.length} пацієнта(ів)`)
    return results

  } catch (error) {
    console.error('Помилка при пошуку пацієнта:', error)
    toast.error('Помилка при пошуку пацієнта')
    throw error
  }
}
