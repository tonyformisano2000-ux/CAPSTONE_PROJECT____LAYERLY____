import { Container } from "react-bootstrap";

const GITHUB_URL = "https://github.com/tonyformisano2000-ux";
const LINKEDIN_URL = "https://www.linkedin.com/in/antonioformisano-fullstack-dev/";
const FOOTER_COLOR = "#e66f55";

const FooterComponent = () => {
  return (
    <footer
      className="text-white fw-bold py-4 py-md-5 m-0 mt-auto"
      // stessa ombra della navbar, ma verso l'alto: stacca il footer dal contenuto
      style={{
        backgroundColor: FOOTER_COLOR,
        boxShadow: "0 -4px 12px rgba(0, 0, 0, 0.35)",
        position: "relative",
        zIndex: 10,
      }}
    >
      <Container className="text-center small">
        {/* su mobile ogni blocco va su una riga sua (d-block), da md in su
            i primi due stanno in linea separati da "·", che su mobile e' nascosto */}
        <p className="mb-0">
          <span className="d-block d-md-inline">© 2026 Layerly</span>
          <span className="d-none d-md-inline"> · </span>
          <span className="d-block d-md-inline">
            A portfolio project by Antonio Formisano
          </span>
          {/* i link stanno sempre su una riga loro, anche su desktop */}
          <span className="d-block mt-1">
            {/* noopener: la pagina aperta non puo' controllare questa scheda */}
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="link-light"
            >
              <i className="bi bi-github me-1"></i>GitHub
            </a>{" "}
            ·{" "}
            <a
              href={LINKEDIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="link-light"
            >
              <i className="bi bi-linkedin me-1"></i>LinkedIn
            </a>
          </span>
        </p>
      </Container>
    </footer>
  );
};

export default FooterComponent;
