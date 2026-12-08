
import { useState } from "react";

function ICTSupport() {
  const [formData, setFormData] = useState({
    email: "",
    category: "",
    priority: "",
    description: "",
  });

  const [ticket, setTicket] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const newTicket = {
      ...formData,
      reference: "ICT-" + Date.now(),
      status: "Pending",
    };

    setTicket(newTicket);
  };

  return (
    <div className="form-container">
      <h2>ICT Support Request</h2>

      <form onSubmit={handleSubmit}>
        <label>Student Email</label>
        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          required
        />

        <label>Problem Category</label>
        <select
          name="category"
          value={formData.category}
          onChange={handleChange}
          required
        >
          <option value="">Select Problem Category</option>
          <option value="LMS">LMS</option>
          <option value="Student Portal">Student Portal</option>
          <option value="Internet">Internet</option>
          <option value="Email">Email</option>
        </select>

        <label>Priority Level</label>
        <select
          name="priority"
          value={formData.priority}
          onChange={handleChange}
          required
        >
          <option value="">Select Priority</option>
          <option value="Low">Low</option>
          <option value="Medium">Medium</option>
          <option value="High">High</option>
        </select>

        <label>Problem Description</label>
        <textarea
          name="description"
          value={formData.description}
          onChange={handleChange}
          placeholder="Describe the ICT problem you are experiencing..."
          required
        />

        <button type="submit" className="submit-button">
          Submit Support Request
        </button>
      </form>

      {ticket && (
        <div className="summary">
          <h3>Support Ticket Generated!</h3>
          <p><strong>Reference Number:</strong> {ticket.reference}</p>
          <p><strong>Email:</strong> {ticket.email}</p>
          <p><strong>Category:</strong> {ticket.category}</p>
          <p><strong>Priority:</strong> {ticket.priority}</p>
          <p><strong>Description:</strong> {ticket.description}</p>
          <p><strong>Status:</strong> {ticket.status}</p>
        </div>
      )}
    </div>
  );
}

export default ICTSupport;
