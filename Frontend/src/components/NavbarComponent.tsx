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
    // a sinistra restano le strisce scure, sotto il logo che e' arancione.
    // zIndex: senza, la hero (che viene dopo nel DOM) verrebbe disegnata sopra l'ombra
    <Navbar
      expand="lg"
      style={{
        backgroundImage: "url(/layerly-bg-banner.jpg)",
        // 105% centrato invece di cover: taglia ~48px per lato dell'immagine originale,
        // cosi' sparisce la linea crema a 2-12px dal bordo sinistro (si confondeva con
        // il bianco del sito) e il bordo resta sulla striscia violetta
        backgroundSize: "105% auto",
        backgroundPosition: "center",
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
          {/* button invece di <i>: si raggiunge da tastiera e ha il cursore a mano.
              lh-1 toglie lo spazio extra della riga attorno all'icona, cosi' resta
              centrata sull'avatar / sul pulsante Login */}
          <button
            type="button"
            className="btn p-0 border-0 mx-3 position-relative d-flex align-items-center"
            onClick={() => navigate("/cart")}
            aria-label={`Cart, ${inTheCart.length} items`}
          >
            <i className="bi bi-cart4 text-black fs-4 lh-1"></i>
            {inTheCart.length > 0 && (
              // badge di Bootstrap: sta sull'angolo in alto a destra senza
              // cambiare l'altezza del pulsante (prima era un <p> con margine)
              <span
                className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger"
                style={{ fontSize: "0.6rem" }}
              >
                {inTheCart.length}
              </span>
            )}
          </button>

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
