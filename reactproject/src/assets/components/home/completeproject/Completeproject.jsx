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
import ProjectPage from "./ProjectPage";
const Completeproject = () => {
  const comProjectObj = [
    {
      id: 2,
      img: pic2,
      price: "$ 100",
      desc: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Pariatur, eum voluptatibus sapiente eius obcaecati tempore. Quos, culpa doloribus soluta iure laboriosam animi in cum libero molestias neque necessitatibus blanditiis eaque!",
    },
    {
      id: 3,
      img: pic3,
      price: "$ 100",
      desc: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Pariatur, eum voluptatibus sapiente eius obcaecati tempore. Quos, culpa doloribus soluta iure laboriosam animi in cum libero molestias neque necessitatibus blanditiis eaque!",
    },
    {
      id: 1,
      img: pic1,
      price: "$ 100",
      desc: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Pariatur, eum voluptatibus sapiente eius obcaecati tempore. Quos, culpa doloribus soluta iure laboriosam animi in cum libero molestias neque necessitatibus blanditiis eaque!",
    },
    {
      id: 4,
      img: pic4,
      price: "$ 100",
      desc: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Pariatur, eum voluptatibus sapiente eius obcaecati tempore. Quos, culpa doloribus soluta iure laboriosam animi in cum libero molestias neque necessitatibus blanditiis eaque!",
    },
    {
      id: 5,
      img: pic5,
      price: "$ 100",
      desc: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Pariatur, eum voluptatibus sapiente eius obcaecati tempore. Quos, culpa doloribus soluta iure laboriosam animi in cum libero molestias neque necessitatibus blanditiis eaque!",
    },
    {
      id: 6,
      img: pic6,
      price: "$ 100",
      desc: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Pariatur, eum voluptatibus sapiente eius obcaecati tempore. Quos, culpa doloribus soluta iure laboriosam animi in cum libero molestias neque necessitatibus blanditiis eaque!",
    },
    {
      id: 7,
      img: pic7,
      price: "$ 100",
      desc: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Pariatur, eum voluptatibus sapiente eius obcaecati tempore. Quos, culpa doloribus soluta iure laboriosam animi in cum libero molestias neque necessitatibus blanditiis eaque!",
    },
    {
      id: 8,
      img: pic8,
      price: "$ 100",
      desc: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Pariatur, eum voluptatibus sapiente eius obcaecati tempore. Quos, culpa doloribus soluta iure laboriosam animi in cum libero molestias neque necessitatibus blanditiis eaque!",
    },
  ];
  return (
    <>
      <Container>
        <h2>Complete Projects</h2>
        <Row>
          {comProjectObj.map((value) => {
            return (
              <Col xs={3} md={3} key={value.id}>
                <ProjectPage item={value}/>
              </Col>
            );
          })}
        </Row>
      </Container>
    </>
  );
};
export default Completeproject;
