export default function Navbar() {
  return (
    <div
      style={{
        backgroundColor: "#5a3422",
        color: "white",
        padding: "20px",
        display: "flex",
        justifyContent: "space-between",
      }}
    >
      <h2>☕ Cool Beans</h2>

      <div
        style={{
          display: "flex",
          gap: "30px",
        }}
      >
        <a href="/">Home</a>
        <a href="/menu">Menu</a>
        <a href="/contact">Contact</a>
      </div>
    </div>
  );
}