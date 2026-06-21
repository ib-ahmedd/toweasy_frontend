"use client";

import { useState } from "react";

interface ApplicationData {
  applicationId: string;
  fullName: string;
  status: "pending" | "approved" | "rejected" | "registered";
}

export default function ApplyDriver() {
  const [submitted, setSubmitted] = useState<ApplicationData | null>(null);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phoneNumber: "",
    licenseNumber: "",
    vehicleInfo: "",
    experience: "",
  });
  const [licenseFile, setLicenseFile] = useState<string | null>(null);

  // Status check states
  const [trackingId, setTrackingId] = useState("");
  const [statusResult, setStatusResult] = useState<ApplicationData | null>(
    null
  );
  const [checkLoading, setCheckLoading] = useState(false);
  const [checkError, setCheckError] = useState("");

  // Registration modal states
  const [showRegModal, setShowRegModal] = useState(false);
  const [regData, setRegData] = useState({ username: "", password: "" });
  const [regLoading, setRegLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setLicenseFile(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const response = await fetch(
        "https://toweasy-server.onrender.com/api/applications",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            ...formData,
            experience: parseInt(formData.experience),
            licenseImage: licenseFile,
          }),
        }
      );
      const data = await response.json();
      if (response.ok) {
        setSubmitted(data);
      }
    } catch (err) {
      console.error("Failed to submit application", err);
      alert("Failed to submit application. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleCheckStatus = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!trackingId) return;
    setCheckLoading(true);
    setCheckError("");
    setStatusResult(null);
    try {
      const res = await fetch(
        `https://toweasy-server.onrender.com/api/applications/${trackingId}`
      );
      if (!res.ok) throw new Error("Application not found");
      const data = await res.json();
      setStatusResult(data);
    } catch (err: any) {
      setCheckError(err.message);
    } finally {
      setCheckLoading(false);
    }
  };

  const handleCompleteRegistration = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!statusResult) return;
    setRegLoading(true);
    try {
      const res = await fetch(
        `https://toweasy-server.onrender.com/api/applications/${
          (statusResult as any).id
        }`,
        {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            status: "registered",
            username: regData.username,
            password: regData.password,
          }),
        }
      );
      if (res.ok) {
        alert(
          "Registration complete! You can now sign in to the drivers site."
        );
        setShowRegModal(false);
        setTrackingId("");
        setStatusResult(null);
      }
    } catch (err) {
      alert("Failed to complete registration");
    } finally {
      setRegLoading(false);
    }
  };

  return (
    <main>
      <section className="hero">
        <div className="container">
          <h1>Join the TowEasy Team</h1>
          <p>
            Earn money on your own schedule as a professional recovery driver.
          </p>
        </div>
      </section>

      <section
        className="section"
        style={{ padding: "80px 0", background: "var(--white)" }}
      >
        <div className="container">
          {submitted ? (
            <div
              className="card"
              style={{ textAlign: "center", padding: "40px" }}
            >
              <div style={{ fontSize: "4rem", marginBottom: "20px" }}>✅</div>
              <h2>Application Received!</h2>
              <div
                style={{
                  background: "#f8f9fa",
                  padding: "20px",
                  borderRadius: "8px",
                  margin: "20px 0",
                }}
              >
                <p style={{ fontSize: "1rem", color: "#666" }}>
                  Your Tracking ID:
                </p>
                <h1
                  style={{
                    color: "var(--admin-primary)",
                    letterSpacing: "2px",
                  }}
                >
                  {submitted.applicationId}
                </h1>
                <p
                  style={{
                    fontSize: "0.9rem",
                    color: "#666",
                    marginTop: "10px",
                  }}
                >
                  Save this ID to check your application status below.
                </p>
              </div>
              <button onClick={() => setSubmitted(null)} className="btn">
                Apply Another
              </button>
              <a
                href="/"
                className="btn"
                style={{ marginLeft: "10px", backgroundColor: "#666" }}
              >
                Back to Home
              </a>
            </div>
          ) : (
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
                gap: "60px",
              }}
            >
              <div>
                <h2 style={{ marginBottom: "20px" }}>Why Drive with Us?</h2>
                <ul style={{ listStyle: "none", padding: "0" }}>
                  <li style={{ marginBottom: "20px" }}>
                    <strong>💰 Competitive Pay:</strong> Earn top rates per
                    recovery with weekly payouts.
                  </li>
                  <li style={{ marginBottom: "20px" }}>
                    <strong>🕒 Flexible Hours:</strong> Choose when you want to
                    be online and accepting requests.
                  </li>
                  <li style={{ marginBottom: "20px" }}>
                    <strong>🛡️ Insurance Support:</strong> We provide additional
                    coverage for all active jobs.
                  </li>
                </ul>

                {/* Status Check Section */}
                <div
                  className="card"
                  style={{ marginTop: "40px", background: "#f0f2f5" }}
                >
                  <h3>Check Status</h3>
                  <p
                    style={{
                      fontSize: "0.9rem",
                      color: "#666",
                      marginBottom: "15px",
                    }}
                  >
                    Enter your tracking ID to see your application progress.
                  </p>
                  <form
                    onSubmit={handleCheckStatus}
                    style={{ display: "flex", gap: "10px" }}
                  >
                    <input
                      type="text"
                      placeholder="TRACKING ID"
                      value={trackingId}
                      onChange={(e) =>
                        setTrackingId(e.target.value.toUpperCase())
                      }
                      style={{ flex: 1, padding: "10px" }}
                    />
                    <button className="btn" disabled={checkLoading}>
                      Check
                    </button>
                  </form>

                  {checkError && (
                    <p
                      style={{
                        color: "red",
                        marginTop: "10px",
                        fontSize: "0.8rem",
                      }}
                    >
                      {checkError}
                    </p>
                  )}

                  {statusResult && (
                    <div
                      style={{
                        marginTop: "20px",
                        padding: "15px",
                        background: "white",
                        borderRadius: "8px",
                      }}
                    >
                      <p>
                        <strong>Name:</strong> {statusResult.fullName}
                      </p>
                      <p>
                        <strong>Status:</strong>{" "}
                        <span
                          style={{
                            color:
                              statusResult.status === "approved"
                                ? "green"
                                : statusResult.status === "rejected"
                                ? "red"
                                : "orange",
                            fontWeight: "bold",
                          }}
                        >
                          {statusResult.status.toUpperCase()}
                        </span>
                      </p>

                      {statusResult.status === "approved" && (
                        <button
                          className="btn"
                          style={{
                            marginTop: "15px",
                            width: "100%",
                            backgroundColor: "green",
                          }}
                          onClick={() => setShowRegModal(true)}
                        >
                          Complete Registration
                        </button>
                      )}
                    </div>
                  )}
                </div>
              </div>

              <div className="form-container" style={{ marginTop: "0" }}>
                <h3>Driver Application Form</h3>
                <form onSubmit={handleSubmit} style={{ marginTop: "20px" }}>
                  <div className="form-group">
                    <label>Full Name</label>
                    <input
                      type="text"
                      name="fullName"
                      value={formData.fullName}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label>Email Address</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label>Phone Number</label>
                    <input
                      type="tel"
                      name="phoneNumber"
                      value={formData.phoneNumber}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label>Towing License Number</label>
                    <input
                      type="text"
                      name="licenseNumber"
                      value={formData.licenseNumber}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label>Upload License Picture</label>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleFileChange}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label>Vehicle Model & Year</label>
                    <input
                      type="text"
                      name="vehicleInfo"
                      value={formData.vehicleInfo}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label>Years of Experience</label>
                    <input
                      type="number"
                      name="experience"
                      value={formData.experience}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <button
                    type="submit"
                    className="btn"
                    style={{ width: "100%" }}
                    disabled={loading}
                  >
                    {loading ? "Submitting..." : "Submit Application"}
                  </button>
                </form>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Registration Modal */}
      {showRegModal && (
        <div
          className="modal-overlay"
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: "rgba(0,0,0,0.7)",
            display: "flex",
            alignItems: "center",
            justifyItems: "center",
            zIndex: 1000,
          }}
        >
          <div
            className="card"
            style={{ margin: "auto", width: "400px", padding: "30px" }}
          >
            <h3>Finalize Registration</h3>
            <p
              style={{
                fontSize: "0.9rem",
                color: "#666",
                margin: "10px 0 20px",
              }}
            >
              Choose your credentials for the drivers platform.
            </p>
            <form onSubmit={handleCompleteRegistration}>
              <div className="form-group">
                <label>Username</label>
                <input
                  type="text"
                  value={regData.username}
                  onChange={(e) =>
                    setRegData({ ...regData, username: e.target.value })
                  }
                  required
                />
              </div>
              <div className="form-group">
                <label>Password</label>
                <input
                  type="password"
                  value={regData.password}
                  onChange={(e) =>
                    setRegData({ ...regData, password: e.target.value })
                  }
                  required
                />
              </div>
              <div style={{ display: "flex", gap: "10px", marginTop: "20px" }}>
                <button
                  type="submit"
                  className="btn"
                  style={{ flex: 1 }}
                  disabled={regLoading}
                >
                  {regLoading ? "Saving..." : "Register"}
                </button>
                <button
                  type="button"
                  className="btn"
                  style={{ backgroundColor: "#666" }}
                  onClick={() => setShowRegModal(false)}
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <footer
        style={{
          background: "var(--secondary-black)",
          color: "var(--white)",
          padding: "40px 0",
          textAlign: "center",
        }}
      >
        <div className="container">
          <p>&copy; 2026 TowEasy Inc. All rights reserved.</p>
        </div>
      </footer>
    </main>
  );
}
