import { useState } from "react";
import AppointmentCard from "../components/AppointmentCard";

function BookingPage() {
  const [formData, setFormData] = useState({
    patientName: "",
    doctorName: "",
    date: "",
    timeSlot: ""
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value
    }));

    setSubmitted(false);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="page">
      <h1>Book Appointment</h1>

      <form onSubmit={handleSubmit} className="booking-form">
        <label>Patient Name</label>

        <input
          type="text"
          name="patientName"
          value={formData.patientName}
          onChange={handleChange}
          required
        />

        <label>Doctor Name</label>

        <input
          type="text"
          name="doctorName"
          value={formData.doctorName}
          onChange={handleChange}
          required
        />

        <label>Date</label>

        <input
          type="date"
          name="date"
          value={formData.date}
          onChange={handleChange}
          required
        />

        <label>Time Slot</label>

        <select
          name="timeSlot"
          value={formData.timeSlot}
          onChange={handleChange}
          required
        >
          <option value="">Select time slot</option>
          <option value="09:00 AM - 09:30 AM">
            09:00 AM - 09:30 AM
          </option>
          <option value="10:00 AM - 10:30 AM">
            10:00 AM - 10:30 AM
          </option>
          <option value="11:00 AM - 11:30 AM">
            11:00 AM - 11:30 AM
          </option>
          <option value="02:00 PM - 02:30 PM">
            02:00 PM - 02:30 PM
          </option>
          <option value="04:00 PM - 04:30 PM">
            04:00 PM - 04:30 PM
          </option>
        </select>

        <button type="submit">
          Book Appointment
        </button>
      </form>

      <div className="live-state">
        <h2>Patient Name: {formData.patientName || "Not entered"}</h2>

        <p>
          Selected Doctor:{" "}
          {formData.doctorName || "Not selected"}
        </p>
      </div>

      {submitted && (
        <AppointmentCard
          patientName={formData.patientName}
          doctorName={formData.doctorName}
          date={formData.date}
          timeSlot={formData.timeSlot}
          status="pending"
        />
      )}
    </div>
  );
}

export default BookingPage;