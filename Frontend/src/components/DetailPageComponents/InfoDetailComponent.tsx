import type { Design, RootState } from "../../types";
import { Link, useNavigate } from "react-router";
import { useDispatch, useSelector } from "react-redux";
import { addToCartAction, removeFromCartAction } from "../../redux/actions";
import "../../generalCss.css";

interface DesignProp {
  design: Design;
}

// dimensione del titolo in base alla lunghezza: un titolo lungo (max 60 caratteri,
// vedi DESIGN_TITLE_MAX_LENGTH in constants.ts) non deve mai occupare piu' di 2-3 righe
const titleSizeClass = (title: string) => {
  if (title.length <= 20) return "display-6";
  if (title.length <= 40) return "h2";
  return "h3";
};

const InfoDetailComponent = ({ design }: DesignProp) => {
  const published = design.publishedAt.split("-");
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const inTheCart = useSelector((state: RootState) => state.cart.content);
  const isInCart = inTheCart.some((item) => item.designId === design.id);

  // Buy: aggiunge al carrello (se non c'e' gia') e porta al carrello
  const handleBuy = () => {
    if (!isInCart) dispatch(addToCartAction(design));
    navigate("/cart");
  };

  return (
    <div className="ps-md-4 mt-4 mt-md-0">
      <h1 className={`${titleSizeClass(design.title)} fw-bold mb-1 text-break`}>
        {design.title}
      </h1>
      {/* rating nascosto finche' non viene calcolato dai commenti reali (Later).
          Testo e link nello stesso paragrafo: prima erano un h6 e un link con
          dimensioni diverse, quindi disallineati */}
      <p className="small text-muted mb-4">
        Published on {published[1]}/{published[0]} by{" "}
        <Link to={`/designer/${design.designerId}`} className="text-decoration-none">
          {design.designerName}
        </Link>
      </p>

      {design.subtitle && <h2 className="h5 mb-2">{design.subtitle}</h2>}
      {design.description && (
        <p className="detail-description text-secondary">
          <span className="text-dark fw-bold">“</span>
          {design.description}
          <span className="text-dark fw-bold">”</span>
        </p>
      )}

      <h3 className="h5 fw-bold mt-4">More about my design</h3>
      <p className="mb-0">Technology: {design.technology}</p>

      {/* stesso stile della homepage: + per il carrello e pillola arancione,
          allineati sulla riga del prezzo */}
      <div className="d-flex align-items-center justify-content-between mt-4 pt-3 border-top">
        <span className="fs-5 fw-semibold">Price: {design.price.toFixed(2)} €</span>
        <div className="d-flex align-items-center gap-2">
          <button
            type="button"
            className="btn p-0 border-0 fs-4 lh-1"
            onClick={() =>
              dispatch(
                isInCart
                  ? removeFromCartAction(design.id)
                  : addToCartAction(design),
              )
            }
            aria-label={isInCart ? "Remove from cart" : "Add to cart"}
            title={isInCart ? "Remove from cart" : "Add to cart"}
          >
            <i className={`bi ${isInCart ? "bi-plus-circle-fill" : "bi-plus-circle"}`}></i>
          </button>
          <button
            type="button"
            className="btn btn-sm rounded-pill card-price-btn px-3"
            onClick={handleBuy}
          >
            Buy
          </button>
        </div>
      </div>
    </div>
  );
};
export default InfoDetailComponent;
