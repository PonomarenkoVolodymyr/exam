import '../../assets/styles/slideItem.scss'

const Slide = ({item}) => {
    const handleClick = () => {
        window.open(item.link, '_blank');
      };
    
      return (
        <div className="slide-item" onClick={handleClick} title='Перейти до новини'>
          <div className="slide-image">
            <img src={item.img} alt={item.title} />
          </div>
          <div className="slide-content">
            <h3 className="slide-title">{item.title}</h3>
            <span className="slide-date">{item.date}</span>
          </div>
        </div>
      );
    };

export default Slide
