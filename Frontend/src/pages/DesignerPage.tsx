import { useState, useEffect } from "react";
import { Container, Row, Badge } from "react-bootstrap";
import { useParams } from "react-router";
import apiFetch, { ApiError } from "../api/apiClient";
import type { Design, PublicUser } from "../types";
import defaultAvatar from "../assets/Sample_User_Icon.png";
import LoadingSpinner from "../components/LoadingSpinner";
import DesignCard from "../components/DesignCard";

const DesignerPage = () => {
  const { id } = useParams();
  const [designer, setDesigner] = useState<PublicUser | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);
  // null = design ancora in caricamento (diverso da [] = nessun design pubblicato)
  const [designerDesigns, setDesignerDesigns] = useState<Design[] | null>(null);
  const [designsError, setDesignsError] = useState(false);

  useEffect(() => {
    if (!id) return;

    apiFetch(`/users/${id}`)
      .then(setDesigner)
      .catch((err) => {
        console.error(err);
        setLoadError(
          err instanceof ApiError && err.status === 404
            ? "Designer not found."
            : "Could not load this designer. Please try again later.",
        );
      });

    apiFetch("/designs")
      .then((allDesigns: Design[]) => {
        // designerId arriva come numero, useParams restituisce una stringa:
        // senza conversione il confronto stretto e' sempre falso
        const filtered = allDesigns
          .filter((d) => String(d.designerId) === String(id))
          .slice(0, 6);
        setDesignerDesigns(filtered);
      })
      .catch((err) => {
        console.error(err);
        setDesignsError(true);
      });
  }, [id]);

  if (loadError) {
    return (
      <Container className="mt-5">
        <h1 className="h3">{loadError}</h1>
      </Container>
    );
  }
  // prima mostrava subito "Designer not found" mentre i dati erano ancora in arrivo
  if (!designer) {
    return <LoadingSpinner label="Loading designer..." />;
  }

  return (
    <Container className="px-0">
      <div className="position-relative">
        <div
          style={{
            height: "180px",
            backgroundImage: `url(${designer.backgroundPhotoUrl ?? ""})`,
            backgroundColor: "#e9ecef",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />
        <Container className="border rounded-4">
          <img
            src={designer.profilePhotoUrl || defaultAvatar}
            className="rounded-circle border border-4 border-white"
            style={{
              width: "120px",
              height: "120px",
              objectFit: "cover",
              marginTop: "-60px",
            }}
          />

          <div className="mt-2 mb-4">
            <h1 className="mb-1">
              {designer.firstName} {designer.lastName}
            </h1>

            <div className="d-flex align-items-center flex-wrap gap-3 text-muted small">
              {designer.location && (
                <span>
                  <i className="bi bi-geo-alt me-1"></i>
                  {designer.location}
                </span>
              )}
              {designer.designerLevel && (
                <Badge
                  bg={
                    designer.designerLevel === "PROFESSIONAL"
                      ? "primary"
                      : "secondary"
                  }
                >
                  {designer.designerLevel === "PROFESSIONAL"
                    ? "Professional designer"
                    : "Amateur designer"}
                </Badge>
              )}
            </div>
          </div>
        </Container>
      </div>

      <Container className="my-4">
        <h2 className="h3 fw-semibold mb-3">Published designs</h2>

        {designsError ? (
          <p className="text-muted">Could not load the designs. Please try again later.</p>
        ) : designerDesigns === null ? (
          <LoadingSpinner label="Loading designs..." />
        ) : designerDesigns.length === 0 ? (
          <p className="text-muted">No designs published yet.</p>
        ) : (
          // stesse card della homepage, con la data di pubblicazione al posto del designer
          <Row>
            {designerDesigns.map((design) => (
              <DesignCard key={design.id} design={design} showPublishDate />
            ))}
          </Row>
        )}
      </Container>
    </Container>
  );
};

export default DesignerPage;
