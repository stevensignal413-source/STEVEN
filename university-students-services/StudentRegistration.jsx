
import { useState } from "react";

function StudentRegistration() {

  const [formData, setFormData] = useState({
    fullName: "",
    registrationNumber: "",
    email: "",
    programme: "",
    yearOfStudy: "",
  });

  const [summary, setSummary] = useState(null);

  // Handle changes in form inputs
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value,
    });
  };

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !formData.fullName.trim() ||
      !formData.registrationNumber.trim() ||
      !formData.email.trim() ||
      !formData.programme ||
      !formData.yearOfStudy
    ) {
      alert("Please fill in all fields.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      alert("Please enter a valid email address.");
      return;
    }

    setSummary({ ...formData });
  };

  // Confirm registration and reset form
  const handleConfirm = () => {
    alert("Student registration confirmed successfully!");

    setFormData({
      fullName: "",
      registrationNumber: "",
      email: "",
      programme: "",
      yearOfStudy: "",
    });

    setSummary(null);
  };

  return (
    <div className="form-container">

      <h1>Student Registration</h1>

      <p className="form-description">
        Enter your details to register for university services.
      </p>

      <form onSubmit={handleSubmit}>

        <label>Full Name</label>
        <input
          type="text"
          name="fullName"
          value={formData.fullName}
          onChange={handleChange}
          placeholder="Enter your full name"
        />

        <label>Registration Number</label>
        <input
          type="text"
          name="registrationNumber"
          value={formData.registrationNumber}
          onChange={handleChange}
          placeholder="Enter registration number"
        />

        <label>Email Address</label>
        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="Enter email address"
        />

        <label>Programme</label>
        <select
          name="programme"
          value={formData.programme}
          onChange={handleChange}
        >
          <option value="">Select programme</option>
          <option value="Software Engineering">
            Software Engineering
          </option>
          <option value="Computer Science">
            Computer Science
          </option>
          <option value="Information Technology">
            Information Technology
          </option>
          <option value="Information Science">
            Information Science
          </option>
          <option value="Business Information Technology">
            Business Information Technology
          </option>
        </select>

        <label>Year of Study</label>
        <select
          name="yearOfStudy"
          value={formData.yearOfStudy}
          onChange={handleChange}
        >
          <option value="">Select year</option>
          <option value="Year 1">Year 1</option>
          <option value="Year 2">Year 2</option>
          <option value="Year 3">Year 3</option>
          <option value="Year 4">Year 4</option>
        </select>

        <button type="submit" className="submit-button">
          Register Student
        </button>

      </form>

      {summary && (
        <div className="summary">

          <h2>Registration Summary</h2>

          <p><strong>Full Name:</strong> {summary.fullName}</p>

          <p>
            <strong>Registration Number:</strong>
            {" "}{summary.registrationNumber}
          </p>

          <p><strong>Email:</strong> {summary.email}</p>

          <p><strong>Programme:</strong> {summary.programme}</p>

          <p><strong>Year of Study:</strong> {summary.yearOfStudy}</p>

          <button
            onClick={handleConfirm}
            className="submit-button"
          >
            Confirm Registration
          </button>

        </div>
      )}

    </div>
  );
}

export default StudentRegistration;
