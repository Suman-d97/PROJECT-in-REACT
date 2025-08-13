import React from "react";
import Card from "react-bootstrap/Card";
function CurrentPage(props) {
  console.log(props);

  return (
    <div>
      <Card.Img variant="top" src={props.item.img} />
      <Card.Body className="cardbody">
        <Card.Title>{props.item.title}</Card.Title>
        <Card.Text>{props.item.dec}</Card.Text>
        <Card.Link href="#" id="cardlink" className="text-decoration-none">
          {props.item.link}
        </Card.Link>
      </Card.Body>
    </div>
  );
}

export default CurrentPage;
