"use client";

import { useState, useEffect } from "react";

interface Location {
  latitude: number;
  longitude: number;
}

interface TowRequest {
  id: string;
  vehicleType: string;
  userName: string;
  userEmail: string;
  userPhone: string;
  location: Location;
  status:
    | "pending"
    | "accepted"
    | "driver_enroute"
    | "with_customer"
    | "towing_vehicle"
    | "at_destination"
    | "completed"
    | "cancelled"
    | "waiting_confirmation"
    | "disputed";
  createdAt: string;
}

export default function RequestPage() {
  const [vehicleType, setVehicleType] = useState("Sedan");
  const [userName, setUserName] = useState("");
  const [userEmail, setUserEmail] = useState("");
  const [userPhone, setUserPhone] = useState("");
  const [location, setLocation] = useState<Location | null>(null);
  const [loading, setLoading] = useState(false);
  const [detecting, setDetecting] = useState(false);
  const [currentRequest, setCurrentRequest] = useState<TowRequest | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const activeStatuses = [
      "pending",
      "accepted",
      "driver_enroute",
      "with_customer",
      "towing_vehicle",
      "at_destination",
      "waiting_confirmation",
      "disputed",
    ];
    if (currentRequest && activeStatuses.includes(currentRequest.status)) {
      const interval = setInterval(async () => {
        try {
          const res = await fetch(
            `https://toweasy-server.onrender.com/api/requests`
          );
          const data: TowRequest[] = await res.json();
          const updated = data.find((r) => r.id === currentRequest.id);
          if (updated && updated.status !== currentRequest.status) {
            setCurrentRequest(updated);
          }
        } catch (err) {
          console.error("Failed to poll status", err);
        }
      }, 5000);
      return () => clearInterval(interval);
    }
  }, [currentRequest]);

  const handleDetectLocation = () => {
    setDetecting(true);
    setError(null);

    if (!navigator.geolocation) {
      setError("Geolocation is not supported by your browser");
      setDetecting(false);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setLocation({
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
        });
        setDetecting(false);
      },
      (err) => {
        setError(
          "Location permission denied. Please enable location to request a tow."
        );
        setDetecting(false);
      }
    );
  };

  const handleRequestTow = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!location) {
      setError("Please detect your location before requesting a tow.");
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const response = await fetch(
        "https://toweasy-server.onrender.com/api/requests",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            vehicleType,
            userName,
            userEmail,
            userPhone,
            location,
          }),
        }
      );

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || "Failed to submit request");
      }

      const data = await response.json();
      setCurrentRequest(data);
    } catch (err: any) {
      setError(
        err.message || "Failed to connect to the server. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleCancelRequest = async () => {
    if (!currentRequest) return;
    setLoading(true);
    try {
      const response = await fetch(
        `https://toweasy-server.onrender.com/api/requests/${currentRequest.id}`,
        {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ status: "cancelled" }),
        }
      );

      if (!response.ok) throw new Error("Failed to cancel request");

      const data = await response.json();
      setCurrentRequest(data);
    } catch (err) {
      setError("Failed to cancel request. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleDenyCompletion = async () => {
    if (!currentRequest) return;
    setLoading(true);
    try {
      const response = await fetch(
        `https://toweasy-server.onrender.com/api/requests/${currentRequest.id}`,
        {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ status: "disputed" }),
        }
      );

      if (!response.ok) throw new Error("Failed to deny completion");

      const data = await response.json();
      setCurrentRequest(data);
    } catch (err) {
      setError("Failed to deny completion. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleConfirmCompletion = async () => {
    if (!currentRequest) return;
    setLoading(true);
    try {
      const response = await fetch(
        `https://toweasy-server.onrender.com/api/requests/${currentRequest.id}`,
        {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ status: "completed" }),
        }
      );

      if (!response.ok) throw new Error("Failed to confirm completion");

      const data = await response.json();
      setCurrentRequest(data);
    } catch (err) {
      setError("Failed to confirm completion. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const getStatusDescription = (status: string) => {
    switch (status) {
      case "pending":
        return "Looking for a nearby tow truck...";
      case "accepted":
        return "A driver has accepted your request!";
      case "driver_enroute":
        return "The driver is currently on the way to your location.";
      case "with_customer":
        return "The driver has arrived at your location.";
      case "towing_vehicle":
        return "Your vehicle is loaded and being towed to the destination.";
      case "at_destination":
        return "The driver has reached the destination.";
      case "waiting_confirmation":
        return "The job is finished. Please confirm completion.";
      case "disputed":
        return "Completion denied. An admin will review your case.";
      case "completed":
        return "The request has been successfully completed.";
      case "cancelled":
        return "The request has been cancelled.";
      default:
        return "";
    }
  };

  return (
    <main>
      <section className="hero">
        <div className="container">
          <h1>Need a Tow?</h1>
          <p>Fill out the form below to get help instantly.</p>
        </div>
      </section>

      <div className="container">
        <div className="form-container">
          {!currentRequest ? (
            <form onSubmit={handleRequestTow}>
              <div className="form-group">
                <label htmlFor="userName">Full Name</label>
                <input
                  type="text"
                  id="userName"
                  value={userName}
                  onChange={(e) => setUserName(e.target.value)}
                  placeholder="Enter your full name"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="userEmail">Email Address</label>
                <input
                  type="email"
                  id="userEmail"
                  value={userEmail}
                  onChange={(e) => setUserEmail(e.target.value)}
                  placeholder="Enter your email"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="userPhone">Phone Number</label>
                <input
                  type="tel"
                  id="userPhone"
                  value={userPhone}
                  onChange={(e) => setUserPhone(e.target.value)}
                  placeholder="Enter your phone number"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="vehicleType">Vehicle Type</label>
                <select
                  id="vehicleType"
                  value={vehicleType}
                  onChange={(e) => setVehicleType(e.target.value)}
                >
                  <option value="Sedan">Sedan</option>
                  <option value="SUV">SUV</option>
                  <option value="Motorcycle">Motorcycle</option>
                  <option value="Truck">Truck</option>
                </select>
              </div>

              <div className="form-group">
                <label>Location</label>
                <div
                  style={{ display: "flex", gap: "10px", alignItems: "center" }}
                >
                  <button
                    type="button"
                    className="btn"
                    style={{
                      fontSize: "0.9rem",
                      padding: "10px 20px",
                      backgroundColor: "var(--dark-grey)",
                    }}
                    onClick={handleDetectLocation}
                    disabled={detecting}
                  >
                    {detecting ? "Detecting..." : "Detect Location"}
                  </button>
                  {location && (
                    <span
                      style={{
                        fontSize: "0.9rem",
                        color: "#28a745",
                        fontWeight: "bold",
                      }}
                    >
                      ✓ Location Detected
                    </span>
                  )}
                </div>
                {location && (
                  <p
                    style={{
                      fontSize: "0.8rem",
                      color: "#666",
                      marginTop: "5px",
                    }}
                  >
                    Lat: {location.latitude.toFixed(4)}, Long:{" "}
                    {location.longitude.toFixed(4)}
                  </p>
                )}
              </div>

              {error && (
                <p style={{ color: "var(--error-red)", marginBottom: "15px" }}>
                  {error}
                </p>
              )}

              <button
                type="submit"
                className="btn"
                style={{ width: "100%" }}
                disabled={loading || detecting}
              >
                {loading ? (
                  <>
                    <span className="loader"></span>
                    Submitting...
                  </>
                ) : (
                  "Request Tow Now"
                )}
              </button>
            </form>
          ) : (
            <div className={`status-card status-${currentRequest.status}`}>
              <h3>
                Request Status:{" "}
                {currentRequest.status.replace("_", " ").toUpperCase()}
              </h3>
              <p>
                <strong>Request ID:</strong> {currentRequest.id}
              </p>
              <p>
                <strong>Name:</strong> {currentRequest.userName}
              </p>
              <p>
                <strong>Vehicle:</strong> {currentRequest.vehicleType}
              </p>
              <p>
                <strong>Location:</strong>{" "}
                {currentRequest.location.latitude.toFixed(4)},{" "}
                {currentRequest.location.longitude.toFixed(4)}
              </p>

              <div
                style={{
                  marginTop: "20px",
                  padding: "15px",
                  background: "#f8f9fa",
                  borderRadius: "8px",
                  borderLeft: "4px solid var(--admin-primary)",
                }}
              >
                <p style={{ fontWeight: "bold", color: "#333" }}>
                  {currentRequest.status === "pending" && (
                    <span
                      className="loader"
                      style={{ marginRight: "10px" }}
                    ></span>
                  )}
                  {getStatusDescription(currentRequest.status)}
                </p>
              </div>

              {currentRequest.status === "waiting_confirmation" && (
                <div
                  style={{
                    marginTop: "20px",
                    padding: "15px",
                    background: "#e7f3ff",
                    borderRadius: "8px",
                    border: "1px solid #b3d7ff",
                  }}
                >
                  <p style={{ color: "#0056b3", fontWeight: "bold" }}>
                    The driver has marked the job as finished.
                  </p>
                  <p
                    style={{
                      fontSize: "0.9rem",
                      color: "#444",
                      marginTop: "5px",
                    }}
                  >
                    Please confirm if your vehicle has been safely
                    towed/assisted.
                  </p>
                  <div
                    style={{ display: "flex", gap: "10px", marginTop: "15px" }}
                  >
                    <button
                      className="btn"
                      style={{
                        flex: 1,
                        backgroundColor: "#28a745",
                        padding: "10px",
                      }}
                      onClick={handleConfirmCompletion}
                      disabled={loading}
                    >
                      {loading ? "Confirming..." : "Confirm"}
                    </button>
                    <button
                      className="btn"
                      style={{
                        flex: 1,
                        backgroundColor: "var(--error-red)",
                        padding: "10px",
                      }}
                      onClick={handleDenyCompletion}
                      disabled={loading}
                    >
                      {loading ? "Denying..." : "Deny"}
                    </button>
                  </div>
                </div>
              )}

              {currentRequest.status === "disputed" && (
                <div
                  style={{
                    marginTop: "20px",
                    padding: "15px",
                    background: "#fff1f2",
                    borderRadius: "8px",
                    border: "1px solid #fecdd3",
                  }}
                >
                  <p style={{ color: "#be123c", fontWeight: "bold" }}>
                    Completion Denied
                  </p>
                  <p
                    style={{
                      fontSize: "0.9rem",
                      color: "#444",
                      marginTop: "5px",
                    }}
                  >
                    Your dispute has been logged. An administrator will review
                    the details and contact you shortly.
                  </p>
                </div>
              )}

              <div style={{ display: "flex", gap: "10px", marginTop: "20px" }}>
                {currentRequest.status === "pending" && (
                  <button
                    className="btn"
                    style={{
                      backgroundColor: "var(--error-red)",
                      fontSize: "1rem",
                      padding: "10px 20px",
                    }}
                    onClick={handleCancelRequest}
                    disabled={loading}
                  >
                    {loading ? "Cancelling..." : "Cancel Request"}
                  </button>
                )}

                {(currentRequest.status === "completed" ||
                  currentRequest.status === "cancelled") && (
                  <button
                    className="btn"
                    style={{ fontSize: "1rem", padding: "10px 20px" }}
                    onClick={() => setCurrentRequest(null)}
                  >
                    New Request
                  </button>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
