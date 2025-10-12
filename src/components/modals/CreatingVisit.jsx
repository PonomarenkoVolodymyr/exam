import { toast } from "react-toastify";
import "../../assets/styles/clinicStyles/creatingVisit.scss"
import { handleOverlayClick } from "../../helper";
import { useState } from "react";
import { createVisit } from "../../services/createVisit";


const CreatingVisit = ({onClose, refreshVisits}) => {
  const [formInProgress, setFormInProgress] = useState(false);
  const [formData, setFormData] = useState({
    date: "",
    time: "",
    complaint: "",
    diagnos: "",
    appointment: "",
  });

  //Беремо айді пацієнта з стораджу
  const storedPatient = sessionStorage.getItem('currentPatient');
  const patient = storedPatient ? JSON.parse(storedPatient) : null;

  //Форматування дати
  const formatDate = (dateString) => {
    if (!dateString) return "";
    const digitsOnly = dateString.replace(/\D/g, "");
    let formattedDate = "";
    if (digitsOnly.length > 0) formattedDate = digitsOnly.substring(0, 2);
    if (digitsOnly.length >= 3) formattedDate += "." + digitsOnly.substring(2, 4);
    if (digitsOnly.length >= 5) formattedDate += "." + digitsOnly.substring(4, 8);
    return formattedDate;
  };

  // Валідація дати
  const isValidDate = (date) =>
    /^(0[1-9]|[12][0-9]|3[01])\.(0[1-9]|1[0-2])\.\d{4}$/.test(date);

   // --- Зміна інпутів ---
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    if (name === "date") {
      setFormData((prev) => ({ ...prev, [name]: formatDate(value) }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  // --- Відправка форми ---
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (formInProgress) return;

    setFormInProgress(true);

    // Валідація
    if (!isValidDate(formData.date)) {
      toast.error("Введіть коректну дату у форматі ДД.ММ.РРРР");
      setFormInProgress(false);
      return;
    }   

    if (formData.complaint.length < 3) {
      toast.error("Скарга замала — мінімум 3 символи");
      setFormInProgress(false);
      return;
    }

    try {
      const result = await createVisit(formData, patient.id);

      if (result.success) {
        setFormData({
          date: "",
          time: "",
          complaint: "",
          diagnos: "",
          appointment: "",
        });
        toast.success("Візит створено!");
        refreshVisits()
        setTimeout(onClose, 800);
      }
    } catch (error) {
      console.error("Error:", error);
      toast.error("Сталася помилка при створенні візиту");
    } finally {
      setFormInProgress(false);
    }
  };

  return (
    <>
  <div className="overlay" onClick={(e)=>handleOverlayClick(e, onClose)}></div>
  <div className="new-visit-wrap">    
    <button className="btn-close" onClick={onClose}></button>
    <h2>Створення нової взаємодії</h2>
   
    <div className="form-wrap">
      <form onSubmit={handleSubmit} id="visit-form" name="visit-form">
        <div className="field">
          <input 
            type="text" 
            name="date" 
            id="date"
            value={formData.date}
            onChange={handleInputChange}
            placeholder="" 
            maxLength={10}
            required
          />
          <label htmlFor="date">Дата</label>
        </div>       
        <div className="area-field">
          <textarea 
            className="area-box"
            type="text" 
            name="complaint"
            id="complaint" 
            value={formData.complaint}
            onChange={handleInputChange}
            placeholder=""
            required
          />
          <label className="area-label" htmlFor="complaint">Скарги</label>
        </div>      
        <div className="area-field">
          <textarea 
            className="area-box"
            type="text" 
            name="diagnos"
            id="diagnos" 
            value={formData.diagnos}
            onChange={handleInputChange}
            placeholder=""
            required
          />
          <label className="area-label" htmlFor="diagnos">Діагноз</label>
        </div>      
        <div className="area-field">
          <textarea 
            className="area-box"
            type="text" 
            name="appointment"
            id="appointment" 
            value={formData.appointment}
            onChange={handleInputChange}
            placeholder=""
            required
          />
          <label className="area-label" htmlFor="appointment ">Призначення</label>
        </div>      
        <button 
          type="submit" 
          className="btn"
          disabled={formInProgress}
        >
          <span>
            {formInProgress ? "Створення..." : "Створити"}
          </span>
        </button>
      </form>
    </div>
    
  </div>
</>
  );

  

}

export default CreatingVisit
