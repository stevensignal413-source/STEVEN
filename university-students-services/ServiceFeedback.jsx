
import { useState } from "react";

function ServiceFeedback() {
  const [formData, setFormData] = useState({
    category: "",
    rating: "",
    comments: "",
    anonymous: false,
  });

  const [feedback, setFeedback] = useState(null);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    setFeedback({ ...formData });
  };

  return (
    <div className="form-container">
      <h2>University Service Feedback</h2>

      <form onSubmit={handleSubmit}>
        <label>Service Category</label>
        <select
          name="category"
          value={formData.category}
          onChange={handleChange}
          required
        >
          <option value="">Select Service</option>
          <option value="Student Registration">Student Registration</option>
          <option value="Appointment Booking">Appointment Booking</option>
          <option value="Document Request">Document Request</option>
          <option value="ICT Support">ICT Support</option>
        </select>

        <label>Satisfaction Rating</label>
        <select
          name="rating"
          value={formData.rating}
          onChange={handleChange}
          required
        >
          <option value="">Select Rating</option>
          <option value="1">1 - Very Poor</option>
          <option value="2">2 - Poor</option>
          <option value="3">3 - Average</option>
          <option value="4">4 - Good</option>
          <option value="5">5 - Excellent</option>
        </select>

        <label>Feedback Comments</label>
        <textarea
          name="comments"
          value={formData.comments}
          onChange={handleChange}
          placeholder="Write your feedback here..."
          maxLength={500}
          required
        />

        <p>
          Characters: {formData.comments.length}/500
        </p>

        <label>
          <input
            type="checkbox"
            name="anonymous"
            checked={formData.anonymous}
            onChange={handleChange}
          />
          Submit feedback anonymously
        </label>

        <button type="submit" className="submit-button">
          Submit Feedback
        </button>
      </form>

      {feedback && (
        <div className="summary">
          <h3>Feedback Submitted Successfully!</h3>
          <p><strong>Service:</strong> {feedback.category}</p>
          <p><strong>Rating:</strong> {feedback.rating}/5</p>
          <p><strong>Comments:</strong> {feedback.comments}</p>
          <p>
            <strong>Submission:</strong>{" "}
            {feedback.anonymous ? "Anonymous" : "Not Anonymous"}
          </p>
          <p>Your feedback has been received. Thank you!</p>
        </div>
      )}
    </div>
  );
}

export default ServiceFeedback;
