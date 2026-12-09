import { BrowserRouter, Routes, Route } from "react-router";
import Homepage from "./pages/Homepage";
import Detail from "./pages/Detail";
import CartPage from "./pages/CartPage";
import Login from "./pages/AuthPage";
import NotFoundPage from "./pages/NotFoundPage";
import OrderConfirmation from "./pages/OrderConfirmationPage";
import PaymentPage from "./pages/PaymentPage";
import ProfilePage from "./pages/ProfilePage";
import NavbarComponent from "./components/NavbarComponent";
import FooterComponent from "./components/FooterComponent";
import DesignerPage from "./pages/DesignerPage";
import ServerWakeUpBanner from "./components/ServerWakeUpBanner";
import BackButton from "./components/BackButton";
function App() {
  return (
    <BrowserRouter>
      <div className="d-flex flex-column min-vh-100">
        <ServerWakeUpBanner />
        <NavbarComponent />
        {/* pb-4 pb-md-5: spazio fisso sopra il footer, uguale al suo padding (py-4 py-md-5).
            Un margine sul footer verrebbe ignorato, perche' mt-auto prende tutto lo spazio libero.
            position-relative: riferimento per la freccia "indietro" (position: absolute) */}
        <main className="flex-grow-1 pb-4 pb-md-5 position-relative">
          <BackButton />
          <Routes>
            <Route path="/" element={<Homepage />} />
            <Route path="/details/:id" element={<Detail />} />
            <Route path="/cart" element={<CartPage />} />
            {/* /catalog (ResearchPage) e' solo un segnaposto: torna con la pagina di ricerca in Later */}
            {/* /library (LibraryPage) usa dati finti: torna con acquisti reali e Saved in Later */}
            <Route path="/login" element={<Login />} />
            <Route path="/orderConfirmation" element={<OrderConfirmation />} />
            <Route path="/payment" element={<PaymentPage />} />
            <Route path="/profile" element={<ProfilePage />} />
            <Route path="/designer/:id" element={<DesignerPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </main>
        <FooterComponent />
      </div>
    </BrowserRouter>
  );
}
export default App;
