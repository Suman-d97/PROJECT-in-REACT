import projectimg from "../../../../public/project/projectimg.jpg";
import "./Projects.css";
import Button from "react-bootstrap/Button";
import { Row, Col } from "react-bootstrap";
import Container from "react-bootstrap/Container";
import Image from "react-bootstrap/Image";
import proimg1 from "../../../../public/project/proimg1.jpg";

const Projects = () => {
  const projectObj = [
    { id: 1, img: proimg1 },
    { id: 1, img: proimg1 },
    { id: 1, img: proimg1 },
    { id: 1, img: proimg1 },
    { id: 1, img: proimg1 },
    { id: 1, img: proimg1 },
    { id: 1, img: proimg1 },
    { id: 1, img: proimg1 },
    { id: 1, img: proimg1 },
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
            <Button variant="warning">Villas</Button>
            <Button variant="warning">Shopping Mall</Button>
            <Button variant="warning">Town Ship</Button>
          </div>
          <Container>
            <Row className="proImgList">
              {projectObj.map((value) => {
                return (
                  <Col xs={6} md={4} key={value.id}>
                    <Image src={value.img} thumbnail />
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
