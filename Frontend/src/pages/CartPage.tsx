import { Container, Row, Col, Button } from "react-bootstrap";
import { useSelector, useDispatch } from "react-redux";
import { Link, useNavigate } from "react-router";
import type { RootState } from "../types/index";
import { removeFromCartAction } from "../redux/actions";
import "../generalCss.css";

const CartPage = () => {
  const content = useSelector((state: RootState) => state.cart.content);
  const token = useSelector((state: RootState) => state.auth.token);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const total = content.reduce((sum, item) => sum + item.priceSnapshot, 0);

  const handleRemove = (designId: string) => {
    dispatch(removeFromCartAction(designId));
  };

  // da ospite si passa dal login: "from" riporta al pagamento, il carrello resta nello store
  const handleCheckout = () => {
    if (token) {
      navigate("/payment");
    } else {
      navigate("/login", { state: { from: "/payment" } });
    }
  };

  if (content.length === 0) {
    return (
      <Container className="mt-5 text-center">
        <h1>your cart is empty!</h1>
        <Link to="/" className="btn btn-primary mt-3">
        Go back to Homepage
        </Link>
      </Container>
    );
  }

  return (
    <Container className="mt-4">
      <h1 className="mb-4">My cart</h1>

      {content.map((item) => {
        return (
          <Row
            key={item.designId}
            className="align-items-center border-bottom py-3"
          >
            <Col xs={2} md={1}>
              <img
                src={item.photoUrl}
                alt={item.title}
                className="w-100 object-fit-cover rounded"
                style={{ height: "60px" }}
              />
            </Col>
            <Col xs={6} md={7}>
              <p className="mb-0 fw-medium">
                {item.title ?? "Design not found"}
              </p>
            </Col>
            <Col xs={2} md={2} className="text-end">
              {item.priceSnapshot.toFixed(2)} €
            </Col>
            <Col xs={2} md={2} className="text-end">
              <Button
                variant="outline-danger"
                size="sm"
                onClick={() => handleRemove(item.designId)}
              >
                <i className="bi bi-trash"></i>
              </Button>
            </Col>
          </Row>
        );
      })}

      <Row className="mt-4">
        <Col className="text-end">
          <p className="fs-5 fw-bold">Total: {total.toFixed(2)} €</p>
          {/* stesso stile dei pulsanti Buy/prezzo del resto del sito (card-price-btn) */}
          <button
            type="button"
            className="btn rounded-pill px-4 card-price-btn"
            onClick={handleCheckout}
          >
            Buy
          </button>
        </Col>
      </Row>
    </Container>
  );
};

export default CartPage;
