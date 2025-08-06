import Card from "react-bootstrap/Card";
import { Row, Col } from "react-bootstrap";
import "./CurrentProject.css";
import news1 from "../../../../../public/currentproject/news1.jpg";
import news2 from "../../../../../public/currentproject/news2.jpg";
import news3 from "../../../../../public/currentproject/news3.jpg";
import news4 from "../../../../../public/currentproject/news4.jpg";
const CurrentProject = () => {
  const ProjectObj = [
    {
      id: 1,
      img: news1,
      title: "Card Title",
      dec: "Some quick example text to build on the card title and make up the bulk of the card's content.",
      link: "More...",
    },
    {
      id: 2,
      img: news2,
      title: "Card Title",
      dec: "Some quick example text to build on the card title and make up the bulk of the card's content.",
      link: "More...",
    },
    {
      id: 3,
      img: news3,
      title: "Card Title",
      dec: "Some quick example text to build on the card title and make up the bulk of the card's content.",
      link: "More...",
    },
    {
      id: 4,
      img: news4,
      title: "Card Title",
      dec: "Some quick example text to build on the card title and make up the bulk of the card's content.",
      link: "More...",
    },
  ];
  return (
    <>
      <h2 className="headtext">Current Projects</h2>
      <Row className="cardcontainer"> 
        {ProjectObj.map((value) => {
          return (
            <Card key={value.id} id="projectimg">
              <Card.Img variant="top" src={value.img} />
              <Card.Body className="cardbody">
                <Card.Title>{value.title}</Card.Title>
                <Card.Text>{value.dec}</Card.Text>
                <Card.Link href="#" id="cardlink" className="text-decoration-none">{value.link}</Card.Link>
              </Card.Body>
            </Card>
          );
        })}
      </Row>
    </>
  );
};
export default CurrentProject;