// Форматування дати для бази данних
export const dateForDB = (dateStr) => {
    if (!dateStr) return '';
        
    const [day, month, year] = dateStr.split('.');    
    if (!day || !month || !year) return '';   
    return `${year}${month}${day}`;
  };
  



//форматування дати для корист
export const dateForUser = (dateStr) => {
    if (!dateStr || dateStr.length !== 8) return '';
    
    // Ділим дату на частини рік, місяць, день.
    const year = dateStr.substring(0, 4);
    const month = dateStr.substring(4, 6);
    const day = dateStr.substring(6, 8);   
    return `${day}.${month}.${year}`;
  };

  // форматуємо час в сумму хвилин
  export const timeToMinutes = (timeStr) => {
    if (!timeStr) return 0;       
    const [hours, minutes] = timeStr.split(':').map(Number);    
    return hours * 60 + minutes;
  };


  //форматуємо в час для користувача
  export const minutesToTime = (totalMinutes) => {
    if (isNaN(totalMinutes) || totalMinutes < 0) {
      console.error('Invalid minutes:', totalMinutes);
      return '00:00';
    } 
   
    const hours = Math.floor(totalMinutes / 60);
    const minutes = totalMinutes % 60;   
    const formattedHours = hours.toString().padStart(2, '0');
    const formattedMinutes = minutes.toString().padStart(2, '0');
    
    return `${formattedHours}:${formattedMinutes}`;
  };


  export const handleOverlayClick = (e, onClose) => {
    if (e.target === e.currentTarget) {
        onClose();
    }
};

export const scrollToSection = (sectionId) => {
  const element = document.getElementById(sectionId);
  if (element) {
      const headerHeight = 160; 
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerHeight;
      
      window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
      });
  }
};