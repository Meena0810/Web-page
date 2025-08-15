/*import React from "react";

export default function HeroSection() {
  const styles = {
    hero: {
      background: "linear-gradient(135deg, #7f5af0, #2cb67d)",
      color: "#fff",
      textAlign: "center",
      padding: "100px 20px",
      fontFamily: "Arial, sans-serif",
    },
    title: {
      fontSize: "3rem",
      fontWeight: "bold",
      marginBottom: "20px",
    },
    subtitle: {
      fontSize: "1.3rem",
      maxWidth: "600px",
      margin: "0 auto 30px",
    },
    button: {
      backgroundColor: "#fff",
      color: "#7f5af0",
      padding: "12px 25px",
      fontSize: "1rem",
      border: "none",
      borderRadius: "8px",
      cursor: "pointer",
      transition: "0.3s ease",
    },
    buttonHover: {
      backgroundColor: "#f4f4f4",
    },
  };

  return (
    <section style={styles.hero}>
      <h1 style={styles.title}>Welcome to Our Company</h1>
      <p style={styles.subtitle}>
        We build modern, scalable, and powerful web & mobile applications to
        take your business to the next level.
      </p>
      <button
        style={styles.button}
        onMouseOver={(e) => (e.target.style.backgroundColor = "#f4f4f4")}
        onMouseOut={(e) => (e.target.style.backgroundColor = "#fff")}
      >
        Get Started
      </button>
    </section>
  );
}*/


import React from "react";
import { Button } from "react-bootstrap";

export default function HeroSection() {
  const styles = {
    hero: {
      backgroundImage: "url('/images.jpeg')", // Your hero background image
      backgroundSize: "cover",
      backgroundPosition: "center",
      height: "90vh",
      position: "relative",
      color: "#fff",
      textAlign: "center",
      display: "flex",
      flexDirection: "column",
      justifyContent: "center",
      alignItems: "center",
      padding: "20px",
    },
    title: {
      fontSize: "3rem",
      fontWeight: "bold",
      marginBottom: "20px",
      textShadow: "2px 2px 6px rgba(0,0,0,0.5)",
    },
    subtitle: {
      fontSize: "1.3rem",
      maxWidth: "600px",
      margin: "0 auto 30px",
      textShadow: "1px 1px 4px rgba(0,0,0,0.5)",
    },
    adBox: {
      background: "linear-gradient(135deg, #7f5af0, #2cb67d)", // Gradient color
      padding: "20px",
      borderRadius: "8px",
      maxWidth: "400px",
      position: "absolute",
      bottom: "20px",
      left: "20px",
      boxShadow: "0 4px 8px rgba(0,0,0,0.3)",
      color: "#fff",
    },
    adText: {
      fontWeight: "bold",
      fontSize: "1.2rem",
      marginBottom: "15px",
    },
    button: {
      backgroundColor: "#e8823c",//azu Jam
      border: "none",
      padding: "10px 20px",
      fontWeight: "bold",
      fontSize: "1rem",
      borderRadius: "6px",
      cursor: "pointer",
      color: "#fff",
    },
  };

  return (
    <section style={styles.hero}>
      
      {/* Advertisement Box */}
      <div style={styles.adBox}>
        <p style={styles.adText}>
          We crash your competitors, Goals and sales records-without The.B.S
        </p>
        <Button style={styles.button}>GET FREE CONSALTATION</Button>
      </div>
    </section>
  );
}
