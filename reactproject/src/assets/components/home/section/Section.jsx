import "./Section.css";
import { Row, Col } from "react-bootstrap";
const Section = () => {
  return (
    <>
      <Row className="sectionlink">
        <Col className="secprojlink">
          <h2>Project link</h2>
          <ul>
            <li>
              <a href="#" className="text-decoration-none text-primary">Singapore Township</a>
            </li>
            <li>
              <a href="#" className="text-decoration-none">Mega luxury Villas</a>
            </li>
            <li>
              <a href="#" className="text-decoration-none">RNT Commercial Shopping Mall</a>
            </li>
            <li>
              <a href="#" className="text-decoration-none">SVN Independent & Duplex Houses</a>
            </li>
            <li>
              <a href="#" className="text-decoration-none">World wide IT park</a>
            </li>
            <li>
              <a href="#" className="text-decoration-none">North Arena SNT Township</a>
            </li>
          </ul>
        </Col>
        <Col className="secprojlink">
          <h2>Large link</h2>
          <ul>
            <li>
              <a href="#" className="text-decoration-none">Singapore Township</a>
            </li>
            <li>
              <a href="#" className="text-decoration-none">Mega luxury Villas</a>
            </li>
            <li>
              <a href="#" className="text-decoration-none">RNT Commercial Shopping Mall</a>
            </li>
            <li>
              <a href="#" className="text-decoration-none">SVN Independent & Duplex Houses</a>
            </li>
            <li>
              <a href="#" className="text-decoration-none">World wide IT park</a>
            </li>
            <li>
              <a href="#" className="text-decoration-none">North Arena SNT Township</a>
            </li>
          </ul>
        </Col>
        <Col className="secprojdec">
          <h2>Our Clients</h2>
          <p>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer
            posuere erat a ante. Anim pariatur cliche reprehenderit, enim
            eiusmod high life accusamus terry richardson ad squid -Someone
            famous in Source Title
          </p>
        </Col>
      </Row>
    </>
  );
};
export default Section;