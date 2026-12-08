import { useState } from "react";

function AppointmentBooking() {
  const [formData, setFormData] = useState({
    registrationNumber: "",
    department: "",
    appointmentDate: "",
    appointmentTime: "",
    purpose: "",
  });

  const [appointment, setAppointment] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const today = new Date().toISOString().split("T")[0];

    if (formData.appointmentDate < today) {
      alert("Please select today or a future date.");
      return;
    }

    setAppointment({ ...formData });
  };

  return (
    <div className="form-container">
      <h2>Appointment Booking</h2>

      <form onSubmit={handleSubmit}>
        <label>Registration Number</label>
        <input
          type="text"
          name="registrationNumber"
          value={formData.registrationNumber}
          onChange={handleChange}
          required
        />

        <label>Department</label>
        <select
          name="department"
          value={formData.department}
          onChange={handleChange}
          required
        >
          <option value="">Select Department</option>
          <option value="ICT">ICT</option>
          <option value="Finance">Finance</option>
          <option value="Examinations">Examinations</option>
          <option value="Academic">Academic</option>
        </select>

        <label>Appointment Date</label>
        <input
          type="date"
          name="appointmentDate"
          min={new Date().toISOString().split("T")[0]}
          value={formData.appointmentDate}
          onChange={handleChange}
          required
        />

        <label>Appointment Time</label>
        <input
          type="time"
          name="appointmentTime"
          value={formData.appointmentTime}
          onChange={handleChange}
          required
        />

        <label>Purpose of Appointment</label>
        <textarea
          name="purpose"
          value={formData.purpose}
          onChange={handleChange}
          required
        />

        <button type="submit" className="submit-button">
          Book Appointment
        </button>
      </form>

      {appointment && (
        <div className="summary">
          <h3>Appointment Booked Successfully!</h3>
          <p><strong>Registration Number:</strong> {appointment.registrationNumber}</p>
          <p><strong>Department:</strong> {appointment.department}</p>
          <p><strong>Date:</strong> {appointment.appointmentDate}</p>
          <p><strong>Time:</strong> {appointment.appointmentTime}</p>
          <p><strong>Purpose:</strong> {appointment.purpose}</p>
        </div>
      )}
    </div>
  );
}

export default AppointmentBooking;