import Button from "react-bootstrap/Button";
import Col from "react-bootstrap/Col";
import Form from "react-bootstrap/Form";
import InputGroup from "react-bootstrap/InputGroup";
import Row from "react-bootstrap/Row";
import "./Homeform.css";
const Homeform = () => {
  return (
    <>
      <Form>
        <Row className="items">
          <Col xs="auto">
            <Form.Label htmlFor="inlineFormInput" visuallyHidden></Form.Label>
            <Form.Control
              className="mb-2"
              id="inlineFormInput"
              placeholder="City"
            />
          </Col>
          <Col xs="auto">
            <Form.Label
              htmlFor="inlineFormInputGroup"
              visuallyHidden
            ></Form.Label>
            <Form.Label className="group">
              <InputGroup className="mb-2">
                <InputGroup.Text>$</InputGroup.Text>
                <Form.Control id="inlineFormInputGroup" placeholder="From" />
              </InputGroup>
              <InputGroup className="mb-2">
                <InputGroup.Text>$</InputGroup.Text>
                <Form.Control id="inlineFormInputGroup" placeholder="To" />
              </InputGroup>
            </Form.Label>
          </Col>
          <Col className="checkbox" xs="auto">
            <Form.Check
              type="checkbox"
              id="autoSizingCheck"
              className="mb-2 text-white"
              label="For Rent"
            />
            <Form.Check
              type="checkbox"
              id="autoSizingCheck"
              className="mb-2 text-white"
              label="For Sale"
            />
          </Col>
          <Col xs="auto">
            <Button type="search" className="bg-warning text-black">
              Search
            </Button>
          </Col>
        </Row>
      </Form>
    </>
  );
};
export default Homeform;