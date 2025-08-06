import { Container, Row, Col } from "react-bootstrap";
import "./Footer.css";
const Footercode = () => {
  return (
    <>
      <footer className="text-white bg-primary">
        <Container>
          <Row id="footercol">
            <Col className="footerlink">
              <a href="#" className="me-2 text-decoration-none text-white">
                About
              </a>
              <a href="#" className="me-2 text-decoration-none text-white">
                Home
              </a>
              <a href="#" className="me-2 text-decoration-none text-white">
                Services
              </a>
              <a href="#" className="me-2 text-decoration-none text-white">
                Price
              </a>
              <a href="#" className="me-2 text-decoration-none text-white">
                Project
              </a>
            </Col>
            <Col className="footerlink">
              <h3>Contact Us</h3>
              <a href="#" className="me-4 text-decoration-none text-white">
                Email: info@gmail.comt
              </a>
              <a href="#" className="me-4 text-decoration-none text-white">
                Phone: +91 7044114670
              </a>
            </Col>
          </Row>
        </Container>
      </footer>
    </>
  );
};
export default Footercode;