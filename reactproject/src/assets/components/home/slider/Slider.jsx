import "./Slider.css";
import Carousel from "react-bootstrap/Carousel";

const HomeSlider = () => {
  return (
    <>
      <Carousel data-bs-theme="dark">
        <Carousel.Item>
          <img
            className="slideimage"
            src="../../../../../public/slideimage/slide1.jpg"
            alt="First slide"
          />
        </Carousel.Item>
        <Carousel.Item>
          <img
            className="slideimage"
            src="../../../../../public/slideimage/slide3.jpg"
            alt="Second slide"
          />
        </Carousel.Item>
        <Carousel.Item>
          <img
            className="slideimage"
            src="../../../../../public/slideimage/slide2.jpg"
            alt="Third slide"
          />
        </Carousel.Item>
      </Carousel>
    </>
  );
};
export default HomeSlider;