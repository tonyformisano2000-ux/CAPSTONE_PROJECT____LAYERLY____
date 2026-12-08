import { Container } from "react-bootstrap";

const GITHUB_URL = "https://github.com/tonyformisano2000-ux";
const LINKEDIN_URL = "https://www.linkedin.com/in/antonioformisano-fullstack-dev/";

const FooterComponent = () => {
  return (
    <footer className="bg-dark text-light py-3 m-0 mt-auto">
      <Container className="text-center small">
        <p className="mb-0">
          © 2026 Layerly · A portfolio project by Antonio Formisano ·{" "}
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
        </p>
      </Container>
    </footer>
  );
};

export default FooterComponent;
