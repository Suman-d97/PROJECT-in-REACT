// import './App.css'
import "bootstrap/dist/css/bootstrap.min.css";
import NavbarCode from "./assets/components/navbar/Navbar";
import HomeSlider from "./assets/components/home/slider/Slider";
import Homeform from "./assets/components/home/form/Homeform";
import Homeparagraph from "./assets/components/home/paragraph/Homeparagraph";
import CurrentProject from "./assets/components/home/currentproject/CurrentProject";
import Completeproject from "./assets/components/home/completeproject/Completeproject";
import Section from "./assets/components/home/section/Section";
import Footercode from "./assets/components/footer/Footer";
import Abouthead from "./assets/components/about/abouthead/Abouthead";
import { BrowserRouter, Routes, Route } from "react-router-dom";


function App() {

  return (
    <>
    
    <BrowserRouter>
    <NavbarCode/>
    <Routes>
      <Route path="/" element={<HomeSlider/>}/>
      <Route path="/" element={<Homeform/>}/>
      <Route path="/" element={<Homeparagraph/>}/>
      <Route path="/" element={<CurrentProject/>}/>
      <Route path="/" element={<Completeproject/>}/>
      <Route path="/" element={<Section/>}/>
      <Route path="/abouthead" element={<Abouthead/>}/>
      <Route path="/footer" element={<Footercode/>}/>
    </Routes>
    </BrowserRouter>

    </>
  );
}

export default App;
