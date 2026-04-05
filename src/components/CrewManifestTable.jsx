import { Table, Badge } from "react-bootstrap";

const CrewManifestTable = () => {
  const crewData = [
    {
      id: "001",
      callsign: "NeoNova",
      sector: "Alpha-7",
      email: "neonova@void.starforge",
      date: "Mar 12, 2026",
      status: "Active",
    },
    {
      id: "002",
      callsign: "ShadowPulse",
      sector: "Beta-19",
      email: "pulse@nebula.starforge",
      date: "Mar 28, 2026",
      status: "In Training",
    },
    {
      id: "003",
      callsign: "CosmicDrift",
      sector: "Gamma-3",
      email: "drift@starforge.io",
      date: "Apr 01, 2026",
      status: "Active",
    },
    {
      id: "004",
      callsign: "LunarVortex",
      sector: "Delta-42",
      email: "vortex@hyperion.starforge",
      date: "Apr 03, 2026",
      status: "On Mission",
    },
  ];

  return (
    <div id="crew" className="mb-5">
      <div className="d-flex align-items-center justify-content-between mb-4">
        <h2 className="mb-0 text-white">
          <i className="bi bi-list-ul me-3"></i>
          Active Crew Manifest
        </h2>
        <Badge bg="info" className="fs-6 px-3 py-2">
          142,837 Registered Explorers
        </Badge>
      </div>

      <div className="table-responsive">
        <Table striped hover variant="dark" className="align-middle">
          <thead>
            <tr>
              <th>#</th>
              <th>Callsign</th>
              <th>Sector ID</th>
              <th>Quantum Email</th>
              <th>Launch Date</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {crewData.map((member) => (
              <tr key={member.id}>
                <td>{member.id}</td>
                <td>{member.callsign}</td>
                <td>{member.sector}</td>
                <td>{member.email}</td>
                <td>{member.date}</td>
                <td>
                  <Badge
                    bg={
                      member.status === "Active"
                        ? "success"
                        : member.status === "In Training"
                          ? "warning"
                          : "danger"
                    }
                  >
                    {member.status}
                  </Badge>
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
      </div>
    </div>
  );
};

export default CrewManifestTable;
