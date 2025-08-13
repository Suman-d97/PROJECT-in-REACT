import "./Price.css";
import { Row, Col } from "react-bootstrap";
import Button from "react-bootstrap/Button";
import Card from "react-bootstrap/Card";

import "../../../../public/price/priceImg.jpg";
const Price = () => {
    const priceObj=[
        {id:1, head:'Basic'}
    ]
  return (
    <>
      <div className="priceSec">
        <h2 className="priceHeadImg">Our Prices</h2>
        <div className="piceList">
          <div className="list1">
            <h2 className="priceHead">Cost</h2>
            <p>
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Quis
              tenetur architecto laborum quia nulla harum natus sapiente neque,
              doloremque a numquam cumque, laudantium soluta ullam ea. Numquam
              assumenda iste dolorem. Praesentium libero dignissimos quas labore
              est asperiores et iusto dolor possimus voluptatibus quisquam,
              corporis explicabo vitae veritatis, dolorem error corrupti, quis
              placeat eligendi eveniet? Tempora expedita necessitatibus est id
              debitis. Perferendis, labore corporis. Ad quas est ducimus,
              dolores reiciendis doloremque porro beatae rerum doloribus.
              Officiis voluptatum dignissimos possimus magnam? Pariatur
              recusandae aliquid consequuntur officiis ab, enim cum iste aliquam
              nihil? Quas ipsum velit dicta. Dolore quidem saepe explicabo
              officia eligendi, voluptatem nesciunt natus est, ipsum cumque
              suscipit ducimus quasi obcaecati esse ratione veritatis nobis
              error consequuntur a, iusto magni similique! Voluptates molestias
              assumenda perferendis repellat porro, qui error nulla eos
              voluptatum distinctio cum iusto amet labore temporibus
              accusantium. Dolores reiciendis, tenetur ea unde neque sit
              excepturi repudiandae soluta at? Atque.
            </p>
          </div>
          <div className="list1">
            <h2 className="priceHead">Range</h2>
            <p>
              At lorem Ipsum available, but the majority have suffered
              alteration in some form by injected humour.
            </p>
            <Row>
              <Col style={{display:'flex'}} className="priceCol">
                <Card style={{ width: '20rem'}}>
                  <Card.Header>Featured</Card.Header>
                  <Card.Body>
                    <Card.Title>Special title treatment</Card.Title>
                    <Card.Text>
                      With supporting text below as a natural lead-in to
                      additional content.
                    </Card.Text>
                    <Button variant="primary">Go somewhere</Button>
                  </Card.Body>
                </Card>
                <Card style={{ width: '20rem' }}>
                  <Card.Header>Featured</Card.Header>
                  <Card.Body>
                    <Card.Title>Special title treatment</Card.Title>
                    <Card.Text>
                      With supporting text below as a natural lead-in to
                      additional content.
                    </Card.Text>
                    <Button variant="primary">Go somewhere</Button>
                  </Card.Body>
                </Card>
                <Card style={{ width: '20rem' }}>
                  <Card.Header>Featured</Card.Header>
                  <Card.Body>
                    <Card.Title>Special title treatment</Card.Title>
                    <Card.Text>
                      With supporting text below as a natural lead-in to
                      additional content.
                    </Card.Text>
                    <Button variant="primary">Go somewhere</Button>
                  </Card.Body>
                </Card>
                <Card style={{ width: '20rem' }}>
                  <Card.Header>Featured</Card.Header>
                  <Card.Body>
                    <Card.Title>Special title treatment</Card.Title>
                    <Card.Text>
                      With supporting text below as a natural lead-in to
                      additional content.
                    </Card.Text>
                    <Button variant="primary">Go somewhere</Button>
                  </Card.Body>
                </Card>
              </Col>
            </Row>
          </div>
        </div>
      </div>
    </>
  );
};
export default Price;
