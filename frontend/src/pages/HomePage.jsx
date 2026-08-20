import AppointmentCard from "../components/AppointmentCard";

function HomePage() {
  return (
    <div className="page">
      <h1>MedCare Plus</h1>

      <p>Hospital Appointment System</p>

      <div className="appointment-section">
        <h2>Sample Appointment</h2>

        <AppointmentCard
          patientName="Rahul Patel"
          doctorName="Dr. Mehta"
          date="2026-08-25"
          timeSlot="10:00 AM - 10:30 AM"
          status="confirmed"
        />
      </div>
    </div>
  );
}

export default HomePage;