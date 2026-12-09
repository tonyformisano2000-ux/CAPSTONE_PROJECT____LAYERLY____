import { Card, Container, Row, Col } from "react-bootstrap";
import { Link, useNavigate } from "react-router";
import { useSelector } from "react-redux";
import "../../generalCss.css";
import type { RootState } from "../../types/index";
import { addToCartAction } from "../../redux/actions";
import { useDispatch } from "react-redux";
import { useState, useEffect, useRef } from "react";
import apiFetch from "../../api/apiClient";
import type { Design } from "../../types";
import LoadingSpinner from "../LoadingSpinner";

// proporzione della foto: fissa l'altezza della card, il testo a destra ci sta dentro
const CARD_PHOTO_RATIO = "1 / 1";

const CatalogComponent = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const inTheCart = useSelector((state: RootState) => state.cart.content);
  // null = ancora in caricamento (diverso da [] = nessun design)
  const [designs, setDesigns] = useState<Design[] | null>(null);
  const [loadError, setLoadError] = useState(false);
  // descrizioni tagliate dalle 3 righe: solo queste hanno sfumatura e freccina
  const descriptionRefs = useRef(new Map<string, HTMLElement>());
  const [truncatedIds, setTruncatedIds] = useState<Set<string>>(new Set());

  useEffect(() => {
    apiFetch("/designs")
      .then(setDesigns)
      .catch((err) => {
        console.error(err);
        setLoadError(true);
      });
  }, []);

  // il ResizeObserver scatta subito dopo observe() e a ogni cambio di dimensione del
  // box della descrizione. Il testo e' tagliato se e' piu' alto del box: succede sia
  // per il limite di 3 righe sia quando su mobile il box si restringe per mancanza di spazio
  useEffect(() => {
    const observer = new ResizeObserver(() => {
      const truncated = new Set<string>();
      descriptionRefs.current.forEach((box, id) => {
        const text = box.firstElementChild as HTMLElement | null;
        if (text && text.scrollHeight > box.clientHeight + 1) truncated.add(id);
      });
      setTruncatedIds(truncated);
    });
    descriptionRefs.current.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, [designs]);

  // prima la sezione restava semplicemente vuota mentre i design erano in arrivo
  if (loadError) {
    return (
      <Container className="my-3">
        <p className="text-muted">Could not load the designs. Please try again later.</p>
      </Container>
    );
  }
  if (designs === null) {
    return <LoadingSpinner label="Loading designs..." />;
  }
  if (designs.length === 0) {
    return (
      <Container className="my-3">
        <p className="text-muted">No designs published yet.</p>
      </Container>
    );
  }

  return (
    <Container className="my-3">
      <Row>
        {designs.slice(0, 6).map((design) => {
          return (
            <Card
              key={design.id}
              className="col-lg-4 col-md-6 p-3 border-0"
            >
              <Row className="g-0">
                <Col xs={6}>
                  {/* la proporzione fissa della foto decide l'altezza di tutta la card.
                      Link a parte: lo stretched-link del prezzo copre solo Card.Body
                      (e' position: absolute), quindi da solo non rendeva cliccabile la foto.
                      tabIndex -1: da tastiera basta il link del prezzo, senza doppioni */}
                  <Link to={`/details/${design.id}`} tabIndex={-1} aria-hidden="true">
                    <Card.Img
                      src={design.photoUrls[0]}
                      alt={design.title}
                      className="w-100 object-fit-cover rounded"
                      style={{ aspectRatio: CARD_PHOTO_RATIO }}
                    />
                  </Link>
                </Col>
                <Col xs={6} className="position-relative">
                  {/* contenuto in absolute a tutta altezza: la colonna prende l'altezza
                      della foto e il testo non puo' allungare la card */}
                  <Card.Body className="position-absolute top-0 start-0 w-100 h-100 d-flex flex-column py-0 ps-3 pe-1">
                    {/* flex-shrink-0 su titolo e designer: se lo spazio non basta si
                        restringe solo la descrizione, mai loro */}
                    <Card.Title className="card-title-responsive line-clamp-2 fw-bold mb-1 flex-shrink-0">
                      {/* stretched-link sul titolo (c'e' sempre): Bootstrap estende l'area
                          cliccabile a tutto Card.Body, quindi il testo della card apre il
                          dettaglio. Prima era sul prezzo, che ora puo' diventare "Buy" */}
                      <Link
                        to={`/details/${design.id}`}
                        className="stretched-link text-reset text-decoration-none"
                      >
                        {design.title}
                      </Link>
                    </Card.Title>

                    {/* z-2: sta sopra lo stretched-link, quindi porta al designer e non al dettaglio */}
                    <Link
                      to={`/designer/${design.designerId}`}
                      className="small text-decoration-none position-relative z-2 align-self-start text-truncate mw-100 flex-shrink-0"
                    >
                      {design.designerName}
                    </Link>

                    {/* massimo 3 righe, e meno se manca spazio (il box si restringe, minHeight 0).
                        Se il testo e' tagliato (is-truncated) l'ultima riga visibile sfuma e,
                        passando sulla card, sparisce e compare la freccina (solo da md in su).
                        La freccina e' solo un segnale: il clic apre il dettaglio.
                        La freccina sta FUORI dal box con la maschera: dentro, la maschera
                        che nasconde l'ultima riga cancellava anche lei */}
                    <div
                      className="small position-relative d-flex flex-column mt-2 mb-2"
                      style={{ minHeight: 0 }}
                    >
                      <div
                        ref={(element) => {
                          if (element) descriptionRefs.current.set(design.id, element);
                          else descriptionRefs.current.delete(design.id);
                        }}
                        className={`card-description-box overflow-hidden ${truncatedIds.has(design.id) ? "is-truncated" : ""}`}
                        style={{ minHeight: 0 }}
                      >
                        <Card.Text className="card-description mb-0">
                          {design.description}
                        </Card.Text>
                      </div>
                      {truncatedIds.has(design.id) && (
                        <i className="bi bi-chevron-down card-more-arrow d-none d-md-block position-absolute bottom-0 start-50 translate-middle-x lh-1"></i>
                      )}
                    </div>

                    {/* mt-auto: la riga in fondo alla card, a destra. z-2 su tutti i
                        pulsanti: stanno sopra lo stretched-link del titolo.
                        - non nel carrello: + (aggiunge) e prezzo (apre il dettaglio)
                        - nel carrello: un solo "Buy" che porta dritto al pagamento con
                          tutto il carrello. I controlli (login, carrello vuoto) sono gia'
                          in PaymentPage, quindi il flusso resta quello del checkout normale */}
                    <div className="d-flex align-items-center justify-content-end gap-2 mt-auto">
                      {inTheCart.some((item) => item.designId === design.id) ? (
                        <button
                          type="button"
                          className="btn btn-sm rounded-pill me-1 px-3 card-price-btn position-relative z-2"
                          onClick={() => navigate("/payment")}
                          aria-label={`Buy ${design.title} and the rest of your cart`}
                        >
                          Buy
                        </button>
                      ) : (
                        <>
                          <button
                            type="button"
                            className="btn p-0 border-0 fs-4 lh-1 position-relative z-2"
                            onClick={() => dispatch(addToCartAction(design))}
                            aria-label={`Add ${design.title} to cart`}
                          >
                            <i className="bi bi-plus-circle"></i>
                          </button>
                          <Link
                            to={`/details/${design.id}`}
                            className="btn btn-sm rounded-pill me-1 card-price-btn position-relative z-2"
                            aria-label={`See details of ${design.title}, ${design.price.toFixed(2)} €`}
                          >
                            {design.price.toFixed(2)} €
                          </Link>
                        </>
                      )}
                    </div>
                  </Card.Body>
                </Col>
              </Row>
            </Card>
          );
        })}
      </Row>
    </Container>
  );
};

export default CatalogComponent;
