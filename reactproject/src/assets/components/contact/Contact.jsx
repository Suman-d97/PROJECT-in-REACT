import Form from "react-bootstrap/Form";
import InputGroup from "react-bootstrap/InputGroup";
import "./Contact.css";
import contactImg from "../../../../public/contact/contactImg.jpg";
import { Col, Row } from "react-bootstrap";
import Button from "react-bootstrap/Button";
import Card from "react-bootstrap/Card";

const Contact = () => {
  return (
    <>
      <div className="contactSection">
        <h2 className="contactHead">Contact Us</h2>
        <Row style={{ margin: "5px 12rem 2px", width: "100%" }}>
          <Col className="contactForm">
            <h2 style={{ margin: "15px 0px 15px", fontSize: "25.5px" }}>
              Your Message
            </h2>
            <p>
              Lorem ipsum, dolor sit amet consectetur adipisicing elit. Dolor
              natus dolorum, fugiat molestiae nostrum ad temporibus quae, neque
              suscipit ex debitis totam, architecto veritatis ea dignissimos
              consequuntur odio pariatur nihil. Consequuntur modi tempore nulla
              alias vitae totam saepe distinctio ut culpa itaque, illo odit ab,
              inventore sunt incidunt quidem, velit voluptate expedita eaque
              ducimus officiis rerum. Illum laboriosam magni deserunt.
            </p>
            <Form>
              <Row style={{ marginBottom: "20px", gap: "10px" }}>
                <Form.Label>Enter Full Name</Form.Label>
                <Col>
                  <Form.Control placeholder="First name" />
                </Col>
                <Col>
                  <Form.Control placeholder="Middle name" />
                </Col>
                <Col>
                  <Form.Control placeholder="Last name" />
                </Col>
                <Form.Group controlId="formGroupEmail">
                  <Form.Label>Email address</Form.Label>
                  <Form.Control type="email" placeholder="Enter email" />
                </Form.Group>
                <Form.Group controlId="formGroupSubject">
                  <Form.Label>Subject</Form.Label>
                  <Form.Control type="subject" placeholder="Subject" />
                </Form.Group>
                <Form.Group
                  className="mb-3"
                  controlId="exampleForm.ControlTextarea1"
                >
                  <Form.Label>Message</Form.Label>
                  <Form.Control
                    as="textarea"
                    rows={3}
                    placeholder="Write your message here..."
                  />
                </Form.Group>
              </Row>
              <Button
                variant="primary"
                style={{ cursor: "pointer", marginBottom: "18px" }}
              >
                Send Message
              </Button>
            </Form>
          </Col>

          <Col className="ourContact" style={{ marginLeft: "10rem" }}>
            <Card style={{ margin: "15px 0px 15px", border: "none" }}>
              <Card.Body>
                <Card.Title style={{ fontSize: "25px" }}>
                  Office Address
                </Card.Title>
                <p style={{ fontSize: "15px", fontWeight: "300" }}>Address</p>
                <p style={{ fontSize: "15px", fontWeight: "300" }}>
                  5th Street, Carl View - United States
                </p>
                <p style={{ fontSize: "15px", fontWeight: "300" }}>Email</p>
                <p style={{ fontSize: "15px", fontWeight: "300" }}>
                  info@webthemez.com
                </p>
                <p style={{ fontSize: "15px", fontWeight: "300" }}>Phone</p>
                <p style={{ fontSize: "15px", fontWeight: "300" }}>
                  +09 123 1234 123
                </p>
              </Card.Body>
            </Card>
          </Col>
          <Col className="ourTime">
            <Card style={{ margin: "15px 0px 15px", border: "none" }}>
              <Card.Body>
                <Card.Title style={{ fontSize: "25px" }}>Timings</Card.Title>
                <p style={{ fontSize: "15px", fontWeight: "300" }}>
                  Monday - Friday
                </p>
                <p style={{ fontSize: "15px", fontWeight: "300" }}>
                  09:00 AM - 6:30 PM
                </p>
                <p style={{ fontSize: "15px", fontWeight: "300" }}>Saturday</p>
                <p style={{ fontSize: "15px", fontWeight: "300" }}>Closed</p>
                <p style={{ fontSize: "15px", fontWeight: "300" }}>Sunday</p>
                <p style={{ fontSize: "15px", fontWeight: "300" }}>Closed</p>
              </Card.Body>
            </Card>
          </Col>
          <h2 style={{ margin: "15px 0px 15px", fontSize: "25px" }}>
            Get connected
          </h2>
          <p>
            Lorem ipsum dolor, sit amet consectetur adipisicing elit. Tempora
            inventore autem vitae architecto assumenda enim facilis id magnam ad
            officiis aperiam, alias quam illo at eos repellendus. Ab, officiis
            quas.
          </p>
        </Row>
      </div>

    </>
  );
};
export default Contact;
