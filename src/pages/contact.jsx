import { Card, Form, Button } from "react-bootstrap";

const Contact = () => {
  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-lg-8">
          <Card className="shadow-lg border-info">
            <Card.Header className="bg-dark text-white text-center py-4">
              <h2>Contact Command Center</h2>
            </Card.Header>
            <Card.Body className="p-4">
              <p className="text-light text-center mb-4">
                Send a quantum transmission to StarForge Command
              </p>
              <Button variant="info" className="w-100 py-3">
                Open Quantum Channel
              </Button>
            </Card.Body>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Contact;
