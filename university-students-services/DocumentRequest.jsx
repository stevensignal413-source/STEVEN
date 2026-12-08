
import { useState } from "react";

function DocumentRequest() {
  const [formData, setFormData] = useState({
    registrationNumber: "",
    documentType: "",
    copies: 1,
    collectionMethod: "",
  });

  const [request, setRequest] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value,
    });

    setRequest(null);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const numberOfCopies = Number(formData.copies);

    if (!formData.registrationNumber.trim()) {
      alert("Please enter your registration number.");
      return;
    }

    if (!Number.isInteger(numberOfCopies) || numberOfCopies < 1) {
      alert("Please enter a valid number of copies.");
      return;
    }

    setRequest({
      ...formData,
      copies: numberOfCopies,
      totalCost: numberOfCopies * 200,
    });
  };

  return (
    <div className="form-container">
      <h2>Academic Document Request</h2>

      <form onSubmit={handleSubmit}>
        <label>Registration Number</label>
        <input
          type="text"
          name="registrationNumber"
          placeholder="Enter registration number"
          value={formData.registrationNumber}
          onChange={handleChange}
          required
        />

        <label>Document Type</label>

        <div className="radio-options">
          <label>
            <input
              type="radio"
              name="documentType"
              value="Academic Transcript"
              checked={formData.documentType === "Academic Transcript"}
              onChange={handleChange}
              required
            />
            Academic Transcript
          </label>

          <label>
            <input
              type="radio"
              name="documentType"
              value="Recommendation Letter"
              checked={formData.documentType === "Recommendation Letter"}
              onChange={handleChange}
            />
            Recommendation Letter
          </label>

          <label>
            <input
              type="radio"
              name="documentType"
              value="Student Status Letter"
              checked={formData.documentType === "Student Status Letter"}
              onChange={handleChange}
            />
            Student Status Letter
          </label>
        </div>

        <label>Number of Copies</label>
        <input
          type="number"
          name="copies"
          min="1"
          step="1"
          value={formData.copies}
          onChange={handleChange}
          required
        />

        <label>Collection Method</label>
        <select
          name="collectionMethod"
          value={formData.collectionMethod}
          onChange={handleChange}
          required
        >
          <option value="">Select Method</option>
          <option value="Physical Collection">Physical Collection</option>
          <option value="Email">Email</option>
        </select>

        <button type="submit" className="submit-button">
          Request Document
        </button>
      </form>

      {request && (
        <div className="summary">
          <h3>Document Request Submitted!</h3>

          <p>
            <strong>Registration Number:</strong>{" "}
            {request.registrationNumber}
          </p>

          <p>
            <strong>Document:</strong> {request.documentType}
          </p>

          <p>
            <strong>Number of Copies:</strong> {request.copies}
          </p>

          <p>
            <strong>Collection Method:</strong>{" "}
            {request.collectionMethod}
          </p>

          <p>
            <strong>Total Cost:</strong> KSh {request.totalCost}
          </p>
        </div>
      )}
    </div>
  );
}

export default DocumentRequest;
