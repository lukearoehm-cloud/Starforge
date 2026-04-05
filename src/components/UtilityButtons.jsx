import { Button } from "react-bootstrap";

const UtilityButtons = () => {
  return (
    <div className="text-center mb-5">
      <Button variant="outline-light" size="lg" className="px-5 me-3 mb-3">
        <i className="bi bi-stars me-2"></i>
        View Star Map
      </Button>

      <Button
        variant="outline-info"
        size="lg"
        className="px-5 d-none d-md-inline-block"
      >
        <i className="bi bi-gear-wide-connected me-2"></i>
        Access Hyperspace Console
      </Button>
    </div>
  );
};

export default UtilityButtons;
