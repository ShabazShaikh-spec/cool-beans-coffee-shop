export default function ContactPage() {
  return (
    <div
      style={{
        backgroundColor: "#f5f2f0",
        minHeight: "100vh",
        padding: "60px 20px",
      }}
    >
      {/* Heading */}

      <h1
        style={{
          textAlign: "center",
          fontSize: "60px",
          color: "#7a5230",
          marginBottom: "10px",
        }}
      >
        Contact Us ☕
      </h1>

      <p
        style={{
          textAlign: "center",
          fontSize: "22px",
          color: "#555",
          marginBottom: "60px",
        }}
      >
        We'd love to hear from you!
      </p>

      {/* Main Section */}

      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "40px",
          flexWrap: "wrap",
        }}
      >
        {/* Left Card */}

        <div
          style={{
            width: "500px",
            backgroundColor: "white",
            padding: "40px",
            borderRadius: "15px",
            boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
          }}
        >
          <h2
            style={{
              color: "#7a5230",
              marginBottom: "25px",
            }}
          >
            Get In Touch
          </h2>

          <p
            style={{
              fontSize: "22px",
              marginBottom: "20px",
              color: "#333",
            }}
          >
            📍 Pune, Maharashtra, India
          </p>

          <p
            style={{
              fontSize: "22px",
              marginBottom: "20px",
              color: "#333",
            }}
          >
            📞 +91 9768349291
          </p>

          <p
            style={{
              fontSize: "22px",
              marginBottom: "30px",
              color: "#333",
            }}
          >
            ✉️ hello@coolbeans.com
          </p>

          <h3
            style={{
              color: "#7a5230",
              marginBottom: "15px",
            }}
          >
            Opening Hours
          </h3>

          <p
            style={{
              fontSize: "20px",
              color: "#555",
            }}
          >
            Monday - Friday: 8:00 AM - 10:00 PM
          </p>

          <p
            style={{
              fontSize: "20px",
              color: "#555",
            }}
          >
            Saturday - Sunday: 9:00 AM - 11:00 PM
          </p>
        </div>

        {/* Right Card */}

        <div
          style={{
            width: "600px",
            backgroundColor: "white",
            padding: "40px",
            borderRadius: "15px",
            boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
          }}
        >
          <h2
            style={{
              color: "#7a5230",
              marginBottom: "25px",
            }}
          >
            Send Us a Message
          </h2>

          <input
            type="text"
            placeholder="Your Name"
            style={{
              width: "100%",
              padding: "15px",
              marginBottom: "20px",
              borderRadius: "10px",
              border: "1px solid #ccc",
              backgroundColor: "white",
              color: "black",
            }}
          />

          <input
            type="email"
            placeholder="Your Email"
            style={{
              width: "100%",
              padding: "15px",
              marginBottom: "20px",
              borderRadius: "10px",
              border: "1px solid #ccc",
              backgroundColor: "white",
              color: "black",
            }}
          />

          <input
            type="text"
            placeholder="Subject"
            style={{
              width: "100%",
              padding: "15px",
              marginBottom: "20px",
              borderRadius: "10px",
              border: "1px solid #ccc",
              backgroundColor: "white",
              color: "black",
            }}
          />

          <textarea
            placeholder="Your Message"
            rows={6}
            style={{
              width: "100%",
              padding: "15px",
              marginBottom: "20px",
              borderRadius: "10px",
              border: "1px solid #ccc",
              backgroundColor: "white",
              color: "black",
            }}
          />

          <button
            style={{
              width: "100%",
              padding: "15px",
              backgroundColor: "#7a5230",
              color: "white",
              border: "none",
              borderRadius: "10px",
              fontSize: "18px",
              cursor: "pointer",
            }}
          >
            Send Message
          </button>
        </div>
      </div>
    </div>
  );
}