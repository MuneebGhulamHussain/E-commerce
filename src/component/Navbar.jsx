import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import AddHomeIcon from '@mui/icons-material/AddHome';
import ProductionQuantityLimitsIcon from '@mui/icons-material/ProductionQuantityLimits';
import InfoIcon from '@mui/icons-material/Info';
import NavDropdown from 'react-bootstrap/NavDropdown';
import { Link, NavLink } from 'react-router-dom';
import styles from "./Navbar.module.css"
import ShoppingCartCheckoutIcon from '@mui/icons-material/ShoppingCartCheckout';

function CollapsibleExample() {
  return (
    <Navbar collapseOnSelect expand="md" className={`bg-body-tertiary ${styles.customStyle}`}  >
      <Container className={styles.secondMainP}>
        <Navbar.Brand className={styles.logo} >ShopSphere  <ShoppingCartCheckoutIcon fontSize="large" /></Navbar.Brand>
        <Navbar.Toggle aria-controls="responsive-navbar-nav" />
        <Navbar.Collapse id="responsive-navbar-nav">
          <Nav className={`ms-auto  ${styles.linkCustom}` }>
            <Nav.Link as={NavLink} to="/">Home <AddHomeIcon /> </Nav.Link>
            <Nav.Link as={NavLink} to="/allProducts" >All Products <ProductionQuantityLimitsIcon/> </Nav.Link>
            <Nav.Link as={NavLink} to="/about">About <InfoIcon/> </Nav.Link>
           
          </Nav>
         
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default CollapsibleExample;