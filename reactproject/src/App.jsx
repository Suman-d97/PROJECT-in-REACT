// import './App.css'
import "bootstrap/dist/css/bootstrap.min.css";
import { NavbarCode } from "./assets/components/navbar/Navbar";
import { HomeSlider } from "./assets/components/home/slider/Slider";
import { Homeform } from "./assets/components/home/form/Homeform";
import { Homeparagraph } from "./assets/components/home/paragraph/Homeparagraph";
import { CurrentProject } from "./assets/components/home/currentproject/CurrentProject";
import { Completeproject } from "./assets/components/home/completeproject/Completeproject";
import { Section } from "./assets/components/home/section/Section";
import { Footercode } from "./assets/components/footer/Footer";


function App() {

  return (
    <>
      <NavbarCode/>
    <HomeSlider/>
    <Homeform/>
    <Homeparagraph/>
    <CurrentProject/>
    <Completeproject/>
    <Section/>
    <Footercode/>
     
    </>
  );
}

export default App;
