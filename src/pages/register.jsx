import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { Card, Form, Button, Row, Col, Alert } from "react-bootstrap";
import { useState } from "react";

const schema = yup.object().shape({
  firstName: yup.string().required("Callsign is required"),
  lastName: yup.string().required("Sector ID is required"),
  email: yup
    .string()
    .email("Invalid quantum email")
    .required("Email is required"),
  password: yup
    .string()
    .min(8, "Access code must be at least 8 characters")
    .required(),
  terms: yup
    .boolean()
    .oneOf([true], "You must agree to the Intergalactic Explorer Code"),
});

const Register = () => {
  const [success, setSuccess] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({
    resolver: yupResolver(schema),
    mode: "onTouched",
  });

  const onSubmit = (data) => {
    console.log("Crew Member Registered:", data);
    setSuccess(true);

    setTimeout(() => {
      reset();
      setSuccess(false);
    }, 2000);
  };

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-lg-8 col-xl-6">
          <Card className="shadow-lg border-info">
            <Card.Header className="text-center py-4 bg-dark text-white">
              <h2 className="mb-0">
                <i className="bi bi-person-plus-fill me-2"></i>
                Crew Registration Form
              </h2>
              <p className="text-info mb-0 mt-2">
                Enter the void. Become legend.
              </p>
            </Card.Header>

            <Card.Body className="p-4">
              {success && (
                <Alert variant="success" className="text-center">
                  ✅ Thrusters ignited! Welcome aboard, Explorer!
                </Alert>
              )}

              <Form onSubmit={handleSubmit(onSubmit)}>
                <Row className="g-3 mb-3">
                  <Col md={6}>
                    <Form.Group>
                      <Form.Label className="text-light">
                        First Name (Callsign)
                      </Form.Label>
                      <Form.Control
                        type="text"
                        {...register("firstName")}
                        isInvalid={!!errors.firstName}
                      />
                      <Form.Control.Feedback type="invalid">
                        {errors.firstName?.message}
                      </Form.Control.Feedback>
                    </Form.Group>
                  </Col>
                  <Col md={6}>
                    <Form.Group>
                      <Form.Label className="text-light">
                        Last Name (Sector ID)
                      </Form.Label>
                      <Form.Control
                        type="text"
                        {...register("lastName")}
                        isInvalid={!!errors.lastName}
                      />
                      <Form.Control.Feedback type="invalid">
                        {errors.lastName?.message}
                      </Form.Control.Feedback>
                    </Form.Group>
                  </Col>
                </Row>

                <Form.Group className="mb-3">
                  <Form.Label className="text-light">
                    Quantum Comms Email
                  </Form.Label>
                  <Form.Control
                    type="email"
                    placeholder="you@nebula.starforge"
                    {...register("email")}
                    isInvalid={!!errors.email}
                  />
                  <Form.Control.Feedback type="invalid">
                    {errors.email?.message}
                  </Form.Control.Feedback>
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label className="text-light">
                    Neural Access Code (Password)
                  </Form.Label>
                  <Form.Control
                    type="password"
                    placeholder="••••••••"
                    {...register("password")}
                    isInvalid={!!errors.password}
                  />
                  <Form.Control.Feedback type="invalid">
                    {errors.password?.message}
                  </Form.Control.Feedback>
                </Form.Group>

                <Form.Group className="mb-4">
                  <Form.Check
                    type="checkbox"
                    label="I agree to the Intergalactic Explorer Code and accept potential exposure to cosmic radiation."
                    {...register("terms")}
                    isInvalid={!!errors.terms}
                    feedback={errors.terms?.message}
                    feedbackType="invalid"
                  />
                </Form.Group>

                <Button
                  variant="success"
                  type="submit"
                  size="lg"
                  className="w-100 py-3 fw-bold"
                >
                  <i className="bi bi-rocket-takeoff-fill me-2"></i>
                  IGNITE THRUSTERS • JOIN THE CREW
                </Button>
              </Form>
            </Card.Body>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Register;
