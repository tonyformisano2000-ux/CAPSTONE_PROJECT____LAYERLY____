import { Button, Col, Form, Alert } from "react-bootstrap";
import { useState } from "react";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useDispatch } from "react-redux";
import { useLocation, useNavigate } from "react-router";
import apiFetch, { ApiError } from "../../api/apiClient";
import { loginSuccessAction } from "../../redux/actions/authActions";
import Layerly_logo from "../../assets/LAYERLY_logo.png";
import "../../generalCss.css";
interface LoginProps {
  modeSetter: () => void;
}

const loginZod = z.object({
  // il trim va PRIMA della validazione: altrimenti uno spazio incollato
  // insieme all'indirizzo lo fa risultare "invalid email"
  email: z
    .string()
    .trim()
    .min(1, "Email is required")
    .pipe(z.email("Email must be valid")),
  pw: z.string().trim().nonempty("Password is required"),
});

type loginFormData = z.infer<typeof loginZod>;

const LoginMode = ({ modeSetter }: LoginProps) => {
  const {
    register,
    handleSubmit,
    resetField,
    setFocus,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<loginFormData>({ resolver: zodResolver(loginZod) });
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  // pagina da cui si e' arrivati al login (es. il pagamento), passata nello state
  const from = (location.state as { from?: string } | null)?.from ?? "/";
  const [loginError, setLoginError] = useState<string | null>(null);

  const onSubmit = async (data: loginFormData) => {
    setLoginError(null);
    try {
      const result = await apiFetch("/auth/login", {
        method: "POST",
        body: JSON.stringify({ email: data.email, password: data.pw }),
      });
      dispatch(loginSuccessAction(result.token, result.user));
      navigate(from, { replace: true });
    } catch (err) {
      console.error(err);
      // 400 di validazione dal backend: il messaggio va sotto il campo giusto
      // (la password nel form si chiama "pw")
      if (err instanceof ApiError && err.fieldErrors) {
        if (err.fieldErrors.email) setError("email", { message: err.fieldErrors.email });
        if (err.fieldErrors.password) setError("pw", { message: err.fieldErrors.password });
        return;
      }
      // 401 credenziali sbagliate, server spento...: avviso sopra il form
      setLoginError(
        err instanceof Error ? err.message : "Could not complete the login",
      );
      // svuoto solo la password: l'email resta cos'i' da poter ritentare
      resetField("pw");
      setFocus("pw");
    }
  };

  return (
    <Col xs={11} md={8} lg={5} className="d-flex flex-column align-items-center bg-light rounded-3 border border-light py-5 ">
      <img src={Layerly_logo} style={{height:"50px"}}/>
      {/* arrivando da "Buy" (carrello o homepage) PaymentPage/CartPage passano
          from: "/payment": il titolo spiega perche' serve il login */}
      <h1 className="text-center">
        {from === "/payment" ? "Log in to complete purchase!" : "Welcome back"}
      </h1>
      <p className=" text-dark">Log in to your Layerly account</p>
      <Form onSubmit={handleSubmit(onSubmit)} className="auth-form">
        {loginError && (
          <Alert
            variant="danger"
            onClose={() => setLoginError(null)}
            dismissible
            className="py-2"
          >
            <i className="bi bi-exclamation-triangle me-2"></i>
            {loginError}
          </Alert>
        )}
        <Form.Group controlId="formGridEmail" className="mb-3">
          <Form.Label>Email</Form.Label>
          <Form.Control
            {...register("email")}
            isInvalid={!!errors.email}
          ></Form.Control>
          <Form.Control.Feedback type="invalid">
            {errors.email?.message}
          </Form.Control.Feedback>
        </Form.Group>
        <Form.Group controlId="formGridPassword" className="mb-4">
          <Form.Label>Password</Form.Label>
          <Form.Control
            type="password"
            {...register("pw")}
            isInvalid={!!errors.pw}
          ></Form.Control>
          <Form.Control.Feedback type="invalid">
            {errors.pw?.message}
          </Form.Control.Feedback>
        </Form.Group>
        <Button className="w-100" type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Logging in..." : "Log in"}
        </Button>
        <p className="mt-3 text-center">
          You don't have an account ?{" "}
          <span
            onClick={() => {
              modeSetter();
            }}
            className=" link-primary"
          >
            Register here
          </span>
        </p>
      </Form>
    </Col>
  );
};
export default LoginMode;
