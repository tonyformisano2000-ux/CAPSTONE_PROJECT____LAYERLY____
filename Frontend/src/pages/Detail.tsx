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
    <Container className="my-4">
      <Row>
        <Col md="6">
          <PhotoComponent design={design} />
        </Col>
        <Col md="6">
          <InfoDetailComponent design={design} />
        </Col>
      </Row>
    </Container>
  );
};
export default Detail;
