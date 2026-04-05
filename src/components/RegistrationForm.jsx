import { useState } from "react";
import { Card, Form, Button, Row, Col } from "react-bootstrap";

const RegistrationForm = () => {
  const [validated, setValidated] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    const form = e.currentTarget;

    if (form.checkValidity() === false) {
      e.stopPropagation();
    } else {
      alert("✅ Thrusters ignited! Welcome aboard, Explorer.");
      form.reset();
    }

    setValidated(true);
  };

  return (
    <div id="register" className="row justify-content-center mb-5">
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
            <Form noValidate validated={validated} onSubmit={handleSubmit}>
              <Row className="g-3 mb-3">
                <Col md={6}>
                  <Form.Group>
                    <Form.Label className="text-light">
                      First Name (Callsign)
                    </Form.Label>
                    <Form.Control type="text" required />
                    <Form.Control.Feedback type="invalid">
                      Please provide your callsign.
                    </Form.Control.Feedback>
                  </Form.Group>
                </Col>
                <Col md={6}>
                  <Form.Group>
                    <Form.Label className="text-light">
                      Last Name (Sector ID)
                    </Form.Label>
                    <Form.Control type="text" required />
                    <Form.Control.Feedback type="invalid">
                      Sector ID is required.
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
                  required
                />
                <Form.Control.Feedback type="invalid">
                  Valid quantum email address required.
                </Form.Control.Feedback>
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label className="text-light">
                  Neural Access Code (Password)
                </Form.Label>
                <Form.Control
                  type="password"
                  placeholder="••••••••"
                  required
                  minLength={8}
                />
                <Form.Control.Feedback type="invalid">
                  Access code must be at least 8 characters.
                </Form.Control.Feedback>
              </Form.Group>

              <Form.Group className="mb-4">
                <Form.Check
                  type="checkbox"
                  label="I agree to the Intergalactic Explorer Code and accept potential exposure to cosmic radiation."
                  required
                  feedback="You must agree before launching."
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
  );
};

export default RegistrationForm;
