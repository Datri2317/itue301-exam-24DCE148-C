import { useEffect, useState } from "react";

function DoctorsPage() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchDoctors = async () => {
      try {
        const response = await fetch(
          "http://localhost:5000/api/v1/doctors"
        );

        if (!response.ok) {
          throw new Error("Failed to fetch doctors");
        }

        const result = await response.json();

        setData(result);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchDoctors();
  }, []);

  if (loading) {
    return (
      <div className="page">
        <h2>Loading doctors...</h2>
      </div>
    );
  }

  if (error) {
    return (
      <div className="page">
        <h2>Error</h2>
        <p>{error}</p>
      </div>
    );
  }

  return (
    <div className="page">
      <h1>Our Doctors</h1>

      <div className="doctor-grid">
        {data.map((doctor) => (
          <div className="doctor-card" key={doctor.id}>
            <h2>{doctor.name}</h2>

            <p>
              <strong>Email:</strong> {doctor.email}
            </p>

            <p>
              <strong>Specialisation:</strong>{" "}
              {doctor.specialisation}
            </p>

            <p>
              <strong>Availability:</strong>{" "}
              {doctor.available ? "Available" : "Not Available"}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default DoctorsPage;