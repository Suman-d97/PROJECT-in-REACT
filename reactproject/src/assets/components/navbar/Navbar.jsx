import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import NavDropdown from "react-bootstrap/NavDropdown";
import "./Navbar.css";

const NavbarCode = () => {
  return (
    <>
      <Navbar className="navbar">
        <Container className="container">
          <Navbar.Brand href="#home" className="navlogo">
            <img
              src="../../../../public/images/navlogo.png"
              alt="../../../../public/images/navlogo.png"
            />
          </Navbar.Brand>
          <Navbar.Collapse className="navsection">
            <Nav className="navitems">
              <Nav.Link href="#home" className="text-warning">
                HOME
              </Nav.Link>
              <Nav.Link href="#about" className="navlink">
                ABOUT
              </Nav.Link>
              <Nav.Link href="#services" className="navlink">
               SERVICES
              </Nav.Link>
              <Nav.Link href="#price" className="navlink">
                PRICE
              </Nav.Link>
              <Nav.Link href="#projects" className="navlink">
                PROJECTS
              </Nav.Link>
              <NavDropdown title="PAGES" id="dropdown">
                <NavDropdown.Item href="#action/1">Action</NavDropdown.Item>
                <NavDropdown.Item href="#action/2">
                  Page 1
                </NavDropdown.Item>
                <NavDropdown.Item href="#action/3">
                  Page 2
                </NavDropdown.Item>
              </NavDropdown>
              <Nav.Link href="#contact" className="navlink">
                CONTACT
              </Nav.Link>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>
    </>
  );
};
export default NavbarCode;