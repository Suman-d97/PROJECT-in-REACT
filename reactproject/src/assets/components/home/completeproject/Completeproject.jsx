import "./Completeproject.css";
import Col from "react-bootstrap/Col";
import Container from "react-bootstrap/Container";
import Image from "react-bootstrap/Image";
import Row from "react-bootstrap/Row";
import pic1 from "../../../../../public/completeproject/pic1.jpg";
import pic2 from "../../../../../public/completeproject/pic2.jpg";
import pic3 from "../../../../../public/completeproject/pic3.jpg";
import pic4 from "../../../../../public/completeproject/pic4.jpg";
import pic5 from "../../../../../public/completeproject/pic5.jpg";
import pic6 from "../../../../../public/completeproject/pic6.jpg";
import pic7 from "../../../../../public/completeproject/pic7.jpg";
import pic8 from "../../../../../public/completeproject/pic8.jpg";
const Completeproject = () => {
  const comProjectObj = [
    { id: 1, img: pic1, price: "$ 100" },
    { id: 2, img: pic2, price: "$ 100" },
    { id: 3, img: pic3, price: "$ 100" },
    { id: 4, img: pic4, price: "$ 100" },
    { id: 5, img: pic5, price: "$ 100" },
    { id: 6, img: pic6, price: "$ 100" },
    { id: 7, img: pic7, price: "$ 100" },
    { id: 8, img: pic8, price: "$ 100" },
  ];
  return (
    <>
      <Container>
        <h2>Complete Projects</h2>
        <Row>
          {comProjectObj.map((value) => {
            return (
              <Col xs={3} md={3} key={value.id}>
                <div className="projectimg">
                  <Image src={value.img} thumbnail />
                  <div className="price">{value.price}</div>
                </div>
              </Col>
            );
          })}
        </Row>
      </Container>
    </>
  );
};
export default Completeproject;