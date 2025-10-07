import Link from 'next/link';
import { Navbar, Nav, Container } from 'react-bootstrap';

export default function MainNav() {
  return (
    <>
      <Navbar bg="dark" variant="dark" expand="lg" fixed="top">
        <Container>
          <Navbar.Brand as={Link} href="/">📚 SUKHMANDEEP KAUR</Navbar.Brand>
          <Navbar.Toggle aria-controls="navbar-nav" />
          <Navbar.Collapse id="navbar-nav">
            <Nav className="me-auto">
              {/* Books link intentionally removed per assignment instructions */}
              <Nav.Link as={Link} href="/favourites">Favourites</Nav.Link>
              <Nav.Link as={Link} href="/about">About</Nav.Link>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>
      <br /><br />
    </>
  );
}
