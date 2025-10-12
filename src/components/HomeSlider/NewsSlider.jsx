import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import '../../assets/styles/newsSlider.scss'
import {mockNews} from "../../mock/nszuNews"
import Slide from "./Slide";

export default function NewsSlider() {
  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 3,
    initialSlide: 0,
    centerMode: false, 
    centerPadding: '40px',
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 3,
          infinite: true,
          dots: true
        }
      },
      {
        breakpoint: 600,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 2,
          initialSlide: 2
        }
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1
        }
      }
    ]
  };
  return (
    <div className="slider-container">
    <h4>Новини НСЗУ</h4>
    <div className="slider-wrap">

    <Slider {...settings}>
    {mockNews.map((item, index) => (
          <div key={index} className="slide-wrapper">
            <Slide item={item} />
          </div>
        ))}
    </Slider>  
    </div>
    </div>
    
  );
}