import { useLocation, useNavigate } from "react-router";
import "../generalCss.css";

// Freccia "torna indietro" in alto a sinistra sotto la navbar, su tutte le pagine tranne:
// - la homepage: prima della home non c'e' una pagina del sito a cui tornare
// - la conferma d'ordine: tornare al pagamento non ha senso (il carrello e' gia' vuoto)
// E' position: absolute rispetto al <main> (App.tsx), quindi non sposta il contenuto
const HIDDEN_ON = ["/", "/orderConfirmation"];

// I redirect del sito (login dal pagamento, carrello vuoto -> /cart) usano replace,
// quindi la pagina intermedia non resta nella cronologia e navigate(-1) non puo'
// rimbalzare su un redirect.
const BackButton = () => {
  const navigate = useNavigate();
  const location = useLocation();

  if (HIDDEN_ON.includes(location.pathname)) return null;

  const handleBack = () => {
    // key "default" = prima pagina aperta in questa scheda (es. link dal CV):
    // navigate(-1) porterebbe fuori dal sito, quindi si va alla homepage
    if (location.key === "default") {
      navigate("/");
    } else {
      navigate(-1);
    }
  };

  return (
    <button
      type="button"
      // d-none d-md-block: niente freccia su mobile (c'e' poco spazio e il browser ha gia' il suo "indietro")
      className="back-btn btn p-0 border-0 position-absolute d-none d-md-block"
      onClick={handleBack}
      aria-label="Go back"
      title="Go back"
    >
      <i className="bi bi-arrow-left"></i>
    </button>
  );
};

export default BackButton;
