import "./Abouthead.css";
import "../../../../../public/about/about.jpg";
import "../../../../../public/about/aboutimg.jpg";
import { Row, Col } from "react-bootstrap";
// import Badge from "react-bootstrap/Badge";
import ListGroup from "react-bootstrap/ListGroup";
const Abouthead = () => {
  return (
    <>
      <div className="about">
        <h2 className="headText">About Us</h2>
        <div className="section">
          <Row className="secRow">
            <Col className="col1">
              <h2 className="sectext1">Our Company</h2>
              <p className="description ">
                Lorem ipsum dolor sit amet, consectetur adipisicing elit.
                Eveniet, consequuntur eius repellendus eos aliquid molestiae ea
                laborum ex Lorem ipsum dolor sit amet, consectetur adipisicing
                elit. Eveniet, consequuntur eius repellendus eos aliquid
                molestiae ea laborum ex quibusdam laudantium voluptates placeat
                consectetur quam aliquam beatae soluta accusantium iusto nihil
                nesciunt unde veniam magnam repudiandae sapiente.
              </p>
              <p>
                Consectetur adipisicing elit. Eveniet, consequuntur eius
                repellendus eos aliquid molestiae ea laborum ex quibusdam
                laudantium voluptates placeat consectetur quam aliquam beatae
                soluta accusantium iusto nihil nesciunt unde veniam magnam
                repudiandae sapiente.
              </p>
            </Col>
            <Col className="col2">
              <img src="../../../../../public/about/about.jpg" alt="" />
            </Col>
            <Col className="col3">
             <h2>Latest News</h2>
              <ListGroup as="ol" numbered>
                <ListGroup.Item
                  as="li"
                  className="d-flex justify-content-between align-items-start"
                >
                  <div className="ms-2 me-auto">
                    <a href="#" className="text-decoration-none">
                      {" "}
                      <div className="fw-bold">Responsive Design</div>
                    </a>
                    Lorem ipsum dolor sit amet, consectetur adipisicing elit. Animi, laborum.
                  </div>
                </ListGroup.Item>
                <ListGroup.Item
                  as="li"
                  className="d-flex justify-content-between align-items-start"
                >
                  <div className="ms-2 me-auto">
                    <a href="#" className="text-decoration-none">
                      {" "}
                      <div className="fw-bold">HTML5, CSS3 and JavaScript</div>
                    </a>
                    Consequuntur eius repellendus eos aliquid molestiae ea laborum ex quibusdam
                  </div>
                </ListGroup.Item>
                <ListGroup.Item
                  as="li"
                  className="d-flex justify-content-between align-items-start"
                >
                  <div className="ms-2 me-auto">
                    <a href="#" className="text-decoration-none">
                      {" "}
                      <div className="fw-bold">Bootstrap</div>
                    </a>
                    Eveniet, consequuntur eius repellendus eos aliquid molestiae ea
                  </div>
                </ListGroup.Item>
                <ListGroup.Item
                  as="li"
                  className="d-flex justify-content-between align-items-start"
                >
                  <div className="ms-2 me-auto">
                    <a href="#" className="text-decoration-none">
                      {" "}
                      <div className="fw-bold">Clean Template</div>
                    </a>
                    Sed, mollitia earum debitis est itaque esse reiciendis amet cupiditate.
                  </div>
                </ListGroup.Item>
                <ListGroup.Item
                  as="li"
                  className="d-flex justify-content-between align-items-start"
                >
                  <div className="ms-2 me-auto">
                    <a href="#" className="text-decoration-none">
                      {" "}
                      <div className="fw-bold">Premium Quality</div>
                    </a>
                    Voluptate minus illo tenetur sint ab in culpa cumque impedit quibusdam. Saepe, molestias quia.
                  </div>
                </ListGroup.Item>
              </ListGroup>
            </Col>
          </Row>
          <div className="col4">
            <h2 className="sectext1">Our Achievements</h2>
            <span>2015</span>
            <p>
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Pariatur,
              totam iusto ratione impedit ab alias tempora architecto est nulla
              molestias eius quia obcaecati veniam molestiae voluptates!
              Repellendus amet similique vel. Atque nam harum ipsam, commodi
              tempora fuga dolore quisquam corporis, omnis ut est suscipit
              laboriosam explicabo modi quae ab praesentium. Qui placeat
              eligendi similique voluptates perferendis itaque, cupiditate
              necessitatibus consequuntur! Excepturi accusantium necessitatibus,
              laboriosam ipsum, nihil vero ut distinctio autem consectetur
              deleniti facere atque fugit vel eius ducimus, possimus blanditiis
              ad iste. Repellendus aspernatur quaerat dolores similique facere
              maxime necessitatibus.
            </p>
            <span>2015</span>
            <p>
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Pariatur,
              totam iusto ratione impedit ab alias tempora architecto est nulla
              molestias eius quia obcaecati veniam molestiae voluptates!
              Repellendus amet similique vel. Atque nam harum ipsam, commodi
              tempora fuga dolore quisquam corporis, omnis ut est suscipit
              laboriosam explicabo modi quae ab praesentium. Qui placeat
              eligendi similique voluptates perferendis itaque, cupiditate
              necessitatibus consequuntur! Excepturi accusantium necessitatibus,
              laboriosam ipsum, nihil vero ut distinctio autem consectetur
              deleniti facere atque fugit vel eius ducimus, possimus blanditiis
              ad iste. Repellendus aspernatur quaerat dolores similique facere
              maxime necessitatibus.
            </p>
            <span>2015</span>
            <p>
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Pariatur,
              totam iusto ratione impedit ab alias tempora architecto est nulla
              molestias eius quia obcaecati veniam molestiae voluptates!
              Repellendus amet similique vel. Atque nam harum ipsam, commodi
              tempora fuga dolore quisquam corporis, omnis ut est suscipit
              laboriosam explicabo modi quae ab praesentium. Qui placeat
              eligendi similique voluptates perferendis itaque, cupiditate
              necessitatibus consequuntur! Excepturi accusantium necessitatibus,
              laboriosam ipsum, nihil vero ut distinctio autem consectetur
              deleniti facere atque fugit vel eius ducimus, possimus blanditiis
              ad iste. Repellendus aspernatur quaerat dolores similique facere
              maxime necessitatibus.
            </p>
            <span>2015</span>
            <p>
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Pariatur,
              totam iusto ratione impedit ab alias tempora architecto est nulla
              molestias eius quia obcaecati veniam molestiae voluptates!
              Repellendus amet similique vel. Atque nam harum ipsam, commodi
              tempora fuga dolore quisquam corporis, omnis ut est suscipit
              laboriosam explicabo modi quae ab praesentium. Qui placeat
              eligendi similique voluptates perferendis itaque, cupiditate
              necessitatibus consequuntur! Excepturi accusantium necessitatibus,
              laboriosam ipsum, nihil vero ut distinctio autem consectetur
              deleniti facere atque fugit vel eius ducimus, possimus blanditiis
              ad iste. Repellendus aspernatur quaerat dolores similique facere
              maxime necessitatibus.
            </p>
          </div>
        </div>
      </div>
    </>
  );
};
export default Abouthead;
