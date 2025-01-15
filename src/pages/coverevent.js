import React, { useState, useEffect } from "react";
import styles from "./coverevent.module.css"
import Header from '../components/Header/Header.js';
import Footer from '../components/Footer/Footer.js'
const CoverEvent = () => {
  const [coverEvents, setCoverEvents] = useState([]);
  const [fromDate, setFromDate] = useState('');
  const [toDate, setToDate] = useState('');
 
  const handleSearch = () => {
    console.log(`From Date: ${fromDate}, To Date: ${toDate}`);
  };

  useEffect(() => {
    // Fetch cover images and dates
    const fetchCoverEvents = async () => {
      try {
        const response = await fetch("http://localhost:5050/upload/api/coverevents");
        const data = await response.json();
        setCoverEvents(data); // Assumes the API returns an array of cover events
      } catch (error) {
        console.error("Error fetching cover events:", error);
      }
    };
    fetchCoverEvents();
  }, []);

  const handleClick = async (name, date) => {
    // Navigate to a new page with event details
    window.location.href = `/events?name=${encodeURIComponent(name)}&date=${encodeURIComponent(date)}`;
  };

  return (
    <div className={styles.outer}>
      <Header/>
      <div className={styles.container}>
        <div className={styles.overlayText}>
          <div className={styles.eventhead}>Welcome to Photo Gallery of Meghna Sakore Bordikar


</div>
<div className={styles.eventhead2}>Search Your Event here
</div>

          </div>
        </div>
        <div className={styles.nextcontainer}>
          <div className={styles.sec1}>
          <div className={styles.datecontainer}>
  <h2 className={styles.heading}>Event Date Filter</h2>
  <div className={styles.inputGroup}>
    <label>
      <input
        type="date"
        value={fromDate}
        onChange={(e) => setFromDate(e.target.value)}
        placeholder="From Date"
        className={styles.input}
      />
    </label>
  </div>
  <div className={styles.inputGroup}>
    <label>
      <input
        type="date"
        value={toDate}
        onChange={(e) => setToDate(e.target.value)}
        placeholder="To Date"
        className={styles.input}
      />
    </label>
  </div>
  <button onClick={handleSearch} className={styles.button}>
    Search
  </button>
</div>

          </div>
    <div style={{ width:"70%",display: "flex", flexWrap: "wrap", gap: "16px" }} className={styles.con2}>
      {coverEvents.map((event) => (
        <div
          key={event._id}
          onClick={() => handleClick(event.name, event.date)}
          style={{
            cursor: "pointer",
            boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
            borderRadius: "8px",
            overflow: "hidden",
            textAlign: "center",
            width: "300px",
          }}
        >
          <img
            src={`http://localhost:5050/${event.path}`} // Assuming event.path contains the relative image URL
            alt={event.name}
            style={{ width: "100%", height: "250px", objectFit: "cover" }}
          />
          <p style={{ fontSize: "16px", color: "#FF5722", margin: "8px 0" }}>
            {new Date(event.date).toLocaleDateString("en-GB", {
              day: "numeric",
              month: "long",
              year: "numeric",
            })}
          </p>
        </div>
      ))}
    </div>
    </div>
    <Footer/>
    </div>
  );
};

export default CoverEvent;
