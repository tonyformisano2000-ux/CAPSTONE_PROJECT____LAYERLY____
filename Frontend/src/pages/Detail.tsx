import { Container, Row, Col } from "react-bootstrap";
import { useParams } from "react-router";
import PhotoComponent from "../components/DetailPageComponents/PhotosComponent";
import InfoDetailComponent from "../components/DetailPageComponents/InfoDetailComponent";
import LoadingSpinner from "../components/LoadingSpinner";
import { useState } from "react";
import { useEffect } from "react";
import apiFetch, { ApiError } from "../api/apiClient";
import type { Design } from "../types";
const Detail = () => {
  const [design, setDesign] = useState<Design | null>(null);
  // null = nessun errore; distingue "non esiste" (404) da "non raggiungibile"
  const [loadError, setLoadError] = useState<string | null>(null);
  const { id } = useParams(); // metto id tra le graffe perché useparams restituisce un oggetto, con le graffe faccio "deconstructoring"

  useEffect(() => {
    if (!id) return;
    apiFetch(`/designs/${id}`)
      .then(setDesign)
      .catch((err) => {
        console.error(err);
        setLoadError(
          err instanceof ApiError && err.status === 404
            ? "Design not found."
            : "Could not load this design. Please try again later.",
        );
      });
  }, [id]);

  if (loadError) {
    return <h1 className="text-center fw-bolder h3 mt-5">{loadError}</h1>;
  }
  // prima mostrava subito "DESIGN NOT FOUND" mentre i dati erano ancora in arrivo
  if (!design) {
    return <LoadingSpinner label="Loading design..." />;
  }
  return (
    // Layout: mobile = carosello + info sotto; tablet (md) = foto con miniature e
    // info sotto; desktop (lg) = foto e info affiancate.
    // mt-3 fino a lg: su mobile e tablet la pagina e' lunga e il footer non si vede
    // insieme alla navbar, quindi la simmetria non serve e 3rem sotto la navbar erano troppi.
    // mt-lg-5 su desktop: sotto bastano i 3rem di pb-5 del <main> (App.tsx), cosi' e' simmetrico
    <Container className="mt-3 mt-lg-5">
      <Row>
        <Col lg="6">
          <PhotoComponent design={design} />
        </Col>
        <Col lg="6">
          <InfoDetailComponent design={design} />
        </Col>
      </Row>
    </Container>
  );
};
export default Detail;
