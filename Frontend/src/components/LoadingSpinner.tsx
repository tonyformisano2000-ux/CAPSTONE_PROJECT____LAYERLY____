import { useEffect, useState } from "react";
import { Spinner } from "react-bootstrap";

interface LoadingSpinnerProps {
  label?: string;
}

// dopo questo tempo si spiega perche' l'attesa e' lunga (vedi ServerWakeUpBanner)
const SLOW_LOADING_MS = 5000;

// Spinner usato mentre una pagina o una sezione aspetta i dati dal backend.
// Senza, le pagine mostravano "not found" o "vuoto" finche' i dati non arrivavano.
const LoadingSpinner = ({ label = "Loading..." }: LoadingSpinnerProps) => {
  const [isSlow, setIsSlow] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsSlow(true), SLOW_LOADING_MS);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="d-flex flex-column align-items-center text-muted py-5" role="status">
      <Spinner animation="border" style={{ color: "#e66f55" }} />
      <p className="mt-3 mb-0">{label}</p>
      {isSlow && (
        <p className="small mt-1 mb-0 text-center">
          The server may take up to 2 minutes to wake up.
        </p>
      )}
    </div>
  );
};

export default LoadingSpinner;
