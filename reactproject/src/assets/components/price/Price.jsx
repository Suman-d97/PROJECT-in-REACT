import "./Price.css";
import { Row, Col } from "react-bootstrap";
import Button from "react-bootstrap/Button";
import Card from "react-bootstrap/Card";

import "../../../../public/price/priceImg.jpg";
const Price = () => {
  const priceObj = [
    {
      id: 1,
      header: "Basic",
      body: [
        "$29 Fee",
        "08 Responsive",
        "12 HTML5/CSS",
        "15 Flex",
        "10 Mobile App",
        "Live Demo",
      ],
      button:"Signup"
    },
    {
      id: 2,
      header: "Standard",
      body: [
        "$29 Fee",
        "08 Responsive",
        "12 HTML5/CSS",
        "15 Flex",
        "10 Mobile App",
        "Live Demo",
      ],
      button:"Signup"
    },
    {
      id: 3,
      header: "Advanced",
      body: [
        "$29 Fee",
        "08 Responsive",
        "12 HTML5/CSS",
        "15 Flex",
        "10 Mobile App",
        "Live Demo",
      ],
      button:"Signup"
    },
    {
      id: 4,
      header: "Mighty",
      body: [
        "$29 Fee",
        "08 Responsive",
        "12 HTML5/CSS",
        "15 Flex",
        "10 Mobile App",
        "Live Demo",
      ],
      button:"Signup"
    },
  ];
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
              {priceObj.map((value) => {
                return (
                  <Col style={{ display: "flex" }} className="priceCol">
                    <Card style={{ width: "20rem", outline: "none" }} key={value.id}>
                      <Card.Header
                        style={{
                          backgroundColor: "rgba(159, 159, 159, 0.9)",
                          textAlign: "center",
                          fontSize: "20px",
                          color: "#000",
                          fontWeight: "400",
                        }}
                      >
                        {value.header}
                      </Card.Header>
                      <Card.Body>
                        <div style={{ textAlign: "center" }}>
                          {value.body.map((item,index) =>{
                            return(
                              <p key={index}>{item}</p>
                            )
                          })}
                      
                          <Button variant="primary">{value.button}</Button>
                        </div>
                      </Card.Body>
                    </Card>
                  </Col>
                );
              })}
            </Row>
          </div>
        </div>
      </div>
    </>
  );
};
export default Price;
