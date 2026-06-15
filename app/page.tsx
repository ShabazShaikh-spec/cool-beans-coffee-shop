import { coffeeMenu } from "../data/coffeeData";

export default function Home() {
  return (
    <div style={{ padding: "30px" }}>

      {/* Hero Section */}
      <div
        style={{
          position: "relative",
          marginBottom: "30px",
        }}
      >
        <img
          src="/coffee.banner.webp"
          alt="Coffee Banner"
          style={{
            width: "100%",
            height: "450px",
            objectFit: "cover",
            borderRadius: "10px",
          }}
        />

        <div
          style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            backgroundColor: "rgba(0,0,0,0.5)",
            padding: "30px",
            borderRadius: "10px",
            textAlign: "center",
            color: "white",
            width: "400px",
          }}
        >
         <h1
          style={{
            fontSize: "52px",
             marginBottom: "15px",
             color: "#FFD700",
             fontWeight: "bold",
              textShadow: "3px 3px 8px black",
          }}
        >
          Cool Beans☕ 
      </h1>

      <p
         style={{
          fontSize: "24px",
          color: "#ffffff",
          fontWeight: "bold",
        }}
      >
    Discover the art of coffee with rich aromas,
smooth flavors and freshly brewed perfection.
</p>

          <button
            style={{
              padding: "10px 20px",
              backgroundColor: "#8B5E3C",
              color: "white",
              border: "none",
              borderRadius: "5px",
              cursor: "pointer",
            }}
          >
            Explore Menu
          </button>
        </div>
      </div>

      {/* Coffee Cards */}
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "20px",
          justifyContent: "center",
        }}
      >
        {coffeeMenu.map((coffee) => (
          <div
            key={coffee.id}
            style={{
              width: "280px",
              border: "2px solid #ddd",
              borderRadius: "10px",
              overflow: "hidden",
              backgroundColor: "white",
              color: "black",
              boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
            }}
          >
            <img
              src={coffee.image}
              alt={coffee.name}
              style={{
                width: "100%",
                height: "200px",
                objectFit: "cover",
              }}
            />

            <div style={{ padding: "15px" }}>
              <h2>{coffee.name}</h2>

              <p>{coffee.category}</p>

              <p>{coffee.details}</p>

              <p>
                <strong>₹{coffee.price}</strong>
              </p>

              <p
                style={{
                  color: "green",
                  fontWeight: "bold",
                }}
              >
                {coffee.offer}
              </p>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
}