// import './App.css'
import "bootstrap/dist/css/bootstrap.min.css";
import NavbarCode from "./assets/components/navbar/Navbar";
import HomeSlider from "./assets/components/home/slider/Slider";
import Homeform from "./assets/components/home/form/Homeform";
import Homeparagraph from "./assets/components/home/paragraph/Homeparagraph";
import CurrentProject from "./assets/components/home/currentproject/CurrentProject";
import Section from "./assets/components/home/section/Section";
import Footercode from "./assets/components/footer/Footer";
import Abouthead from "./assets/components/about/abouthead/Abouthead";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Service from "./assets/components/service/Service";
import Price from "./assets/components/price/Price";
import Projects from "./assets/components/projects/Projects";
import Contact from "./assets/components/contact/Contact";
import Completeproject from "./assets/components/home/completeproject/Completeproject";



function App() {
  return (
    <>
      <BrowserRouter>
        <NavbarCode />
        <Routes>
          <Route
            path="/"
            element={
              <>
                <HomeSlider />
                <Homeform />
                <Homeparagraph />
                <CurrentProject />
                <Completeproject />
                <Section />
              </>
            }
          />
          <Route path="/about" element={<Abouthead />}/>
        <Route path="service" element={<Service/>}/>
        <Route path="price" element={<Price/>}/>
        <Route path="projects" element={<Projects/>}/>
        <Route path="contact" element={<Contact/>}/>
        </Routes>
        <Footercode />
      </BrowserRouter>

    </>
  );
}

export default App;
