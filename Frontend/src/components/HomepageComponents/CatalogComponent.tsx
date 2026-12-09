import { Container, Row } from "react-bootstrap";
import { useState, useEffect } from "react";
import apiFetch from "../../api/apiClient";
import type { Design } from "../../types";
import LoadingSpinner from "../LoadingSpinner";
import DesignCard from "../DesignCard";

const CatalogComponent = () => {
  // null = ancora in caricamento (diverso da [] = nessun design)
  const [designs, setDesigns] = useState<Design[] | null>(null);
  const [loadError, setLoadError] = useState(false);

  useEffect(() => {
    apiFetch("/designs")
      .then(setDesigns)
      .catch((err) => {
        console.error(err);
        setLoadError(true);
      });
  }, []);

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

  // mt-4 mt-md-5: sotto la hero lo stesso spazio che c'e' sopra il footer
  return (
    <Container className="mt-4 mt-md-5 mb-3">
      <Row>
        {designs.slice(0, 6).map((design) => (
          <DesignCard key={design.id} design={design} />
        ))}
      </Row>
    </Container>
  );
};

export default CatalogComponent;
