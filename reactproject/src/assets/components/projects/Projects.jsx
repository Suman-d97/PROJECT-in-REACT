import projectimg from "../../../../public/project/projectimg.jpg";
import "./Projects.css";
import Button from "react-bootstrap/Button";
import { Row, Col } from "react-bootstrap";
import Container from "react-bootstrap/Container";

import img1 from "../../../../public/project/img1.jpg";
import img2 from "../../../../public/project/img2.jpg";
import img3 from "../../../../public/project/img3.jpg";
import img4 from "../../../../public/project/img4.jpg";
import img5 from "../../../../public/project/img5.jpg";
import img6 from "../../../../public/project/img6.jpg";
import img7 from "../../../../public/project/img7.jpg";
import img8 from "../../../../public/project/img8.jpg";
import img9 from "../../../../public/project/img9.jpg";
import ProjectPage from "./ProjectPage";

const Projects = () => {
  const projectObj = [
    { id: 1, img: img1, price: "$1000" },
    { id: 2, img: img2, price: "$2000" },
    { id: 3, img: img3, price: "$1500" },
    { id: 4, img: img4, price: "$1020" },
    { id: 5, img: img5, price: "$1000" },
    { id: 6, img: img6, price: "$5000" },
    { id: 7, img: img7, price: "$1280" },
    { id: 8, img: img8, price: "$2500" },
    { id: 9, img: img9, price: "$1400" },
  ];
  return (
    <>
      <div className="projectSec">
        <h2 className="proHead">Our Projects</h2>
        <div className="proList">
          <h2 className="proText">
            At lorem Ipsum available, but the majority have suffered alteration
            in some form by injected huffered altehe majority have suffered
            alteration in some form by injected huffered alteration in some form
            by injected humour.uffered alteration in some form by injected h
          </h2>
          <div className="proBtn">
            <Button variant="warning">All</Button>
            <Button variant="warning" style={{background:"rgba(3, 9, 33, 1)", color:"white", border:"none"}}>Villas</Button>
            <Button variant="warning" style={{background:"rgba(3, 9, 33, 1)", color:"white", border:"none"}}>Shopping Mall</Button>
            <Button variant="warning" style={{background:"rgba(3, 9, 33, 1)", color:"white", border:"none"}}>Town Ship</Button>
          </div>
          <Container>
            <Row>
              {projectObj.map((value) => {
                return (
                  <Col xs={5} md={4} key={value.id}>
                    <ProjectPage item={value} />
                  </Col>
                );
              })}
            </Row>
          </Container>
        </div>
      </div>
    </>
  );
};
export default Projects;
