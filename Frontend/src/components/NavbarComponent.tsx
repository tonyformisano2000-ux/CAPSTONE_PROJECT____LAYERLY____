import Button from "react-bootstrap/Button";
import Container from "react-bootstrap/Container";
import Navbar from "react-bootstrap/Navbar";
import Dropdown from "react-bootstrap/Dropdown";
import { DropdownButton } from "react-bootstrap";
import { useSelector, useDispatch } from "react-redux";
import type { RootState } from "../types/index";
import { useNavigate } from "react-router";
import Layerly_logo from "../assets/LAYERLY_logo.png";
import simpleUser from "../assets/Sample_User_Icon.png";
import { logoutAction } from "../redux/actions/authActions";
function NavbarComponent() {
  const logoURL = Layerly_logo;
  const navigate = useNavigate();
  const inTheCart = useSelector((state: RootState) => state.cart.content);
  const token = useSelector((state: RootState) => state.auth.token);
  const user = useSelector((state: RootState) => state.auth.user);
  const isLoggedIn = !!token;
  const dispatch = useDispatch();

  const handleLogout = () => {
    dispatch(logoutAction());
    navigate("/");
  };

  return (
    // il banner sta in public/: si usa con il percorso assoluto, Vite non lo elabora.
    // "left center" tiene le strisce scure sotto il logo, che e' arancione.
    // zIndex: senza, la hero (che viene dopo nel DOM) verrebbe disegnata sopra l'ombra
    <Navbar
      expand="lg"
      style={{
        backgroundImage: "url(/layerly-bg-banner.jpg)",
        backgroundSize: "cover",
        backgroundPosition: "left center",
        boxShadow: "0 4px 12px rgba(0, 0, 0, 0.35)",
        zIndex: 10,
      }}
    >
      <Container fluid className="d-flex justify-content-between">
        <Navbar.Brand onClick={() => navigate("/")}>
          <img
            src={logoURL}
            alt="Layerly Logo"
            // drop-shadow segue la trasparenza del PNG: l'ombra contorna ogni lettera
            // (box-shadow invece disegnerebbe un rettangolo). Due livelli: bordo netto + alone
            style={{
              height: "70px",
              marginLeft: "10px",
              filter:
                "drop-shadow(0 0 1px rgba(0, 0, 0, 0.9)) drop-shadow(0 0 6px rgba(0, 0, 0, 0.6))",
            }}
          />
        </Navbar.Brand>

        {/* searchbar rimossa finche' non c'e' la ricerca vera (GET /designs?q=, in Later) */}
        <div className="d-flex align-items-center">
          <i
            className="bi bi-cart4 text-black fs-4 mx-3 mt-2 position-relative"
            onClick={() => navigate("/cart")}
          >
            {inTheCart.length > 0 && (
              <p
                className="position-absolute rounded-circle ms-1 text-white bg-danger top-0 start-50 d-flex justify-content-center"
                style={{ fontSize: "0.5rem", width: "15px", height: "15px" }}
              >
                {inTheCart.length}
              </p>
            )}
          </i>

          {isLoggedIn ? (
            <DropdownButton
              align="end"
              title={
                <>
                  <img
                    src={user?.profilePhotoUrl || simpleUser}
                    className="rounded-circle bg-secondary-subtle border border-secondary border-3 object-fit-cover"
                    style={{ height: "30px", width: "30px" }}
                  />
                  {user && <span className="ms-2 small">{user.firstName}</span>}
                </>
              }
              id="navbarScrollingDropdown"
              variant="white"
            >
              <Dropdown.Item onClick={() => navigate("/profile")}>
                My Profile
              </Dropdown.Item>
              <Dropdown.Item onClick={() => navigate("/library")}>
                My Library
              </Dropdown.Item>
              <Dropdown.Divider />
              <Dropdown.Item disabled>Business (coming soon!)</Dropdown.Item>
              <Dropdown.Item onClick={handleLogout}>Logout</Dropdown.Item>
            </DropdownButton>
          ) : (
            <Button
              className="border border-danger bg-white text-danger"
              onClick={() => navigate("/login")}
            >
              Login
            </Button>
          )}
        </div>
      </Container>
    </Navbar>
  );
}

export default NavbarComponent;
