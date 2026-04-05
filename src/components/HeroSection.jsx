import { Container, Image } from "react-bootstrap";

const HeroSection = () => {
  return (
    <div id="home" className="text-center mb-5">
      <h1 className="display-3 fw-bold mb-3 text-white">
        Welcome to <span className="text-info">StarForge</span>
      </h1>
      <p className="lead fs-4 mb-4 text-light">
        Forge your legacy among the stars. Join the elite interstellar
        exploration crew.
      </p>

      <Container fluid className="px-0 mb-4">
        <Image
          src="https://picsum.photos/id/1015/1920/600"
          fluid
          rounded
          className="hero-image w-100"
          alt="Nebula Starfield"
        />
      </Container>

      <Image
        src="https://picsum.photos/id/64/300/300"
        roundedCircle
        className="border border-info border-4 shadow-lg"
        width={180}
        height={180}
        alt="Astronaut Captain"
      />
    </div>
  );
};

export default HeroSection;
