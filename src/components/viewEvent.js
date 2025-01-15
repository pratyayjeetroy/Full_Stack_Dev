import React, { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";

const EventDetails = () => {
  const [searchParams] = useSearchParams();
  const name = searchParams.get("name");
  const date = searchParams.get("date");
  const [eventDetails, setEventDetails] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchEventDetails = async () => {
      try {
        const response = await fetch(
          `http://localhost:5050/upload/api/events?name=${encodeURIComponent(name)}&date=${encodeURIComponent(date)}`
        );
        if (!response.ok) {
          throw new Error("Event details not found");
        }
        const data = await response.json();
        setEventDetails(data);
      } catch (error) {
        setError(error.message);
        console.error("Error fetching event details:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchEventDetails();
  }, [name, date]);

  if (loading) {
    return <p>Loading event details...</p>;
  }

  if (error) {
    return <p>Error: {error}</p>;
  }

  // Ensure location and content are available from the first event
  const firstEvent = eventDetails[0];

  return (
    <div>
      <h2>{name}</h2>
      <p>Date: {new Date(date).toLocaleDateString("en-GB")}</p>
      {/* Display location and content once */}
      {firstEvent && (
        <>
          {firstEvent.location && <p>Location: {firstEvent.location}</p>}
          {firstEvent.content && <p>Content: {firstEvent.content}</p>}
        </>
      )}
      {eventDetails.length > 0 ? (
        <div style={{ display: "flex", flexWrap: "wrap", gap: "16px", marginTop: "16px" }}>
          {eventDetails.map((event, index) => (
            <div key={event._id}>
              {event.path && (
                <img
                  src={`http://localhost:5050/${event.path.replace(/\\/g, '/')}`}
                  alt={`Event ${index}`}
                  style={{ width: "200px", height: "200px", objectFit: "cover" }}
                />
              )}
            </div>
          ))}
        </div>
      ) : (
        <p>No event images available.</p>
      )}
    </div>
  );
};

export default EventDetails;
