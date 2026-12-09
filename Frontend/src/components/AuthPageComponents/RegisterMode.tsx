import { Alert, Button, Col, Form } from "react-bootstrap";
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
interface RegisterProps {
  modeSetter: () => void;
}

// solo lettere (anche accentate), con spazi, apostrofi e trattini interni:
// stessa regola di NAME_PATTERN in RegisterRequest.java
const NAME_REGEX = /^\p{L}+(?:[ '-]\p{L}+)*$/u;

const registerZod = z
  .object({
    firstName: z
      .string()
      .trim()
      .nonempty("First name is required")
      .min(2, "At least 2 characters required")
      .regex(NAME_REGEX, "First name can contain only letters"),
    lastName: z
      .string()
      .trim()
      .nonempty("Last name is required")
      .min(2, "At least 2 characters required")
      .regex(NAME_REGEX, "Last name can contain only letters"),
    // il trim va PRIMA della validazione, altrimenti uno spazio iniziale o
    // finale fa fallire un indirizzo valido
    email: z
      .string()
      .trim()
      .min(1, "Email is required")
      .pipe(z.email("Email must be valid")),
    pw: z
      .string()
      .trim()
      .nonempty("Password is required")
      .min(6, "Password must be at least 6 characters"),
    confirmPw: z.string().trim().nonempty("Please confirm the password"),
    role: z.enum(["CUSTOMER", "DESIGNER"]),
  })
  .refine((data) => data.pw === data.confirmPw, {
    message: "Passwords don't match",
    path: ["confirmPw"],
  });

type registerFormData = z.infer<typeof registerZod>;

// nomi dei campi nel backend -> nomi nel form (la password nel form si chiama "pw")
const BACKEND_FIELDS: Record<string, keyof registerFormData> = {
  firstName: "firstName",
  lastName: "lastName",
  email: "email",
  password: "pw",
  role: "role",
};

const RegisterMode = ({ modeSetter }: RegisterProps) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  // stesso state del login: AuthPage cambia solo componente, l'URL resta /login
  const from = (location.state as { from?: string } | null)?.from ?? "/";
  const [registerError, setRegisterError] = useState<string | null>(null);
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<registerFormData>({
    resolver: zodResolver(registerZod),
    defaultValues: { role: "CUSTOMER" },
  });

  const onSubmit = async (data: registerFormData) => {
    setRegisterError(null);
    try {
      const result = await apiFetch("/auth/register", {
        method: "POST",
        body: JSON.stringify({
          firstName: data.firstName,
          lastName: data.lastName,
          email: data.email,
          password: data.pw,
          role: data.role,
        }),
      });
      dispatch(loginSuccessAction(result.token, result.user));
      navigate(from, { replace: true });
    } catch (err) {
      console.error(err);
      // errori che appartengono a un campo: il messaggio va sotto quel campo
      if (err instanceof ApiError && err.status === 409) {
        setError("email", { message: err.message });
        return;
      }
      if (err instanceof ApiError && err.fieldErrors) {
        Object.entries(err.fieldErrors).forEach(([field, message]) => {
          const formField = BACKEND_FIELDS[field];
          if (formField) setError(formField, { message });
        });
        return;
      }
      // tutto il resto (server spento, errore inatteso): avviso sopra il form
      setRegisterError(
        err instanceof Error ? err.message : "Could not complete the registration",
      );
    }
  };

  return (
    <Col xs={11} md={8} lg={5} className="d-flex flex-column align-items-center bg-light rounded-3 border border-light py-5">
      <img src={Layerly_logo} style={{ height: "50px" }} />
      <h1>Create account</h1>
      <p className="text-dark">Join Layerly today</p>
      <Form onSubmit={handleSubmit(onSubmit)} className="auth-form">
        {registerError && (
          <Alert
            variant="danger"
            onClose={() => setRegisterError(null)}
            dismissible
            className="py-2"
          >
            <i className="bi bi-exclamation-triangle me-2"></i>
            {registerError}
          </Alert>
        )}
        <Form.Group controlId="formGridFirstName" className="mb-3">
          <Form.Label>First name</Form.Label>
          <Form.Control
            {...register("firstName")}
            isInvalid={!!errors.firstName}
          ></Form.Control>
          <Form.Control.Feedback type="invalid">
            {errors.firstName?.message}
          </Form.Control.Feedback>
        </Form.Group>
        <Form.Group controlId="formGridLastName" className="mb-3">
          <Form.Label>Last name</Form.Label>
          <Form.Control
            {...register("lastName")}
            isInvalid={!!errors.lastName}
          ></Form.Control>
          <Form.Control.Feedback type="invalid">
            {errors.lastName?.message}
          </Form.Control.Feedback>
        </Form.Group>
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
        <Form.Group controlId="formGridRole" className="mb-3">
          <Form.Label>Account type</Form.Label>
          <Form.Select {...register("role")} isInvalid={!!errors.role}>
            <option value="CUSTOMER">Customer — buy and download designs</option>
            <option value="DESIGNER">Designer — publish your own designs</option>
          </Form.Select>
          <Form.Control.Feedback type="invalid">
            {errors.role?.message}
          </Form.Control.Feedback>
        </Form.Group>
        <Form.Group controlId="formGridPassword" className="mb-3">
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
        <Form.Group controlId="formGridConfirmPassword" className="mb-4">
          <Form.Label>Confirm password</Form.Label>
          <Form.Control
            type="password"
            {...register("confirmPw")}
            isInvalid={!!errors.confirmPw}
          ></Form.Control>
          <Form.Control.Feedback type="invalid">
            {errors.confirmPw?.message}
          </Form.Control.Feedback>
        </Form.Group>
        <Button className="w-100" type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Creating account..." : "Sign up"}
        </Button>
        <p className="mt-3 text-center">
          Already have an account?{" "}
          <span onClick={() => modeSetter()} className="link-primary">
            Log in here
          </span>
        </p>
      </Form>
    </Col>
  );
};

export default RegisterMode;
