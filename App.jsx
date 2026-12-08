
import { useState } from "react";
import "./App.css";

import StudentRegistration from "./components/StudentRegistration";
import AppointmentBooking from "./components/AppointmentBooking";
import DocumentRequest from "./components/DocumentRequest";
import ICTSupport from "./components/ICTSupport";
import ServiceFeedback from "./components/ServiceFeedback";

function App() {
  const [activeService, setActiveService] = useState("Dashboard");

  const services = [
    {
      id: "Registration",
      number: "01",
      title: "Student Registration",
      description: "Register your student details and academic programme.",
      icon: "🎓",
    },
    {
      id: "Appointments",
      number: "02",
      title: "Appointment Booking",
      description: "Schedule a meeting with a university department.",
      icon: "📅",
    },
    {
      id: "Documents",
      number: "03",
      title: "Academic Documents",
      description: "Request transcripts and other academic letters.",
      icon: "📄",
    },
    {
      id: "ICT Support",
      number: "04",
      title: "ICT Support",
      description: "Report LMS, portal, email and internet problems.",
      icon: "💻",
    },
    {
      id: "Feedback",
      number: "05",
      title: "Service Feedback",
      description: "Rate university services and share suggestions.",
      icon: "💬",
    },
  ];

  return (
    <div className="app-container">

      {/* University Header */}
      <header className="header">
        <div className="university-logo">KSU</div>

        <div>
          <h2>KISII UNIVERSITY</h2>
          <p>Student Services Portal</p>
        </div>
      </header>

      <div className="main-layout">

        {/* Sidebar Navigation */}
        <aside className="sidebar">
          <h3>STUDENT SERVICES</h3>

          <button
            className={
              activeService === "Dashboard"
                ? "nav-link active"
                : "nav-link"
            }
            onClick={() => setActiveService("Dashboard")}
          >
            🏠 Dashboard
          </button>

          {services.map((service) => (
            <button
              key={service.id}
              className={
                activeService === service.id
                  ? "nav-link active"
                  : "nav-link"
              }
              onClick={() => setActiveService(service.id)}
            >
              {service.number} &nbsp; {service.id}
            </button>
          ))}
        </aside>

        {/* Main Content */}
        <main className="content">

          <p className="breadcrumb">
            Home / {activeService}
          </p>

          {activeService === "Dashboard" ? (
            <>
              <section className="welcome">
                <h1>Welcome, Student!</h1>
                <p>
                  Access your university services in one place.
                </p>
              </section>

              <h2 className="section-title">
                Available Services
              </h2>

              <div className="services-grid">
                {services.map((service) => (
                  <div
                    className="service-card"
                    key={service.id}
                  >
                    <div className="service-icon">
                      {service.icon}
                    </div>

                    <div>
                      <h3>{service.title}</h3>
                      <p>{service.description}</p>

                      <button
                        className="access-button"
                        onClick={() =>
                          setActiveService(service.id)
                        }
                      >
                        Access service →
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </>
          ) : activeService === "Registration" ? (
            <StudentRegistration />
          ) : activeService === "Appointments" ? (
            <AppointmentBooking />
          ) : activeService === "Documents" ? (
            <DocumentRequest />
          ) : activeService === "ICT Support" ? (
            <ICTSupport />
          ) : activeService === "Feedback" ? (
            <ServiceFeedback />
          ) : (
            <section className="placeholder">
              <h1>{activeService}</h1>

              <p>
                This service is currently unavailable.
              </p>

              <button
                className="back-button"
                onClick={() => setActiveService("Dashboard")}
              >
                ← Back to Dashboard
              </button>
            </section>
          )}

        </main>
      </div>

      {/* Footer */}
      <footer className="footer">
        SOEN 303 • Educational Prototype | No data is sent to the University
      </footer>

    </div>
  );
}

export default App;
