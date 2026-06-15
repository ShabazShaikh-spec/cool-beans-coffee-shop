export default function MenuPage() {
  const menuItems = [
    {
      id: 11,
      name: "Iced Mocha",
      category: "Cold Coffee",
      image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699",
      price: 260,
      details: "Cold coffee with chocolate flavor and whipped cream.",
      offer: "Free Chocolate Topping",
    },
    {
      id: 12,
      name: "Frappuccino",
      category: "Blended Coffee",
      image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd",
      price: 290,
      details: "Blended iced coffee with cream and flavoring.",
      offer: "15% OFF",
    },
    {
      id: 13,
      name: "Vanilla Latte",
      category: "Flavored Coffee",
      image: "https://images.unsplash.com/photo-1497636577773-f1231844b336",
      price: 250,
      details: "Classic latte infused with vanilla syrup.",
      offer: "Free Vanilla Shot",
    },
    {
      id: 14,
      name: "Caramel Macchiato",
      category: "Flavored Coffee",
      image: "https://images.unsplash.com/photo-1509785307050-d4066910ec1e",
      price: 270,
      details: "Espresso, milk and caramel drizzle.",
      offer: "20% OFF",
    },
    {
      id: 15,
      name: "Hazelnut Coffee",
      category: "Flavored Coffee",
      image: "https://images.unsplash.com/photo-1498804103079-a6351b050096",
      price: 260,
      details: "Rich coffee flavored with hazelnut syrup.",
      offer: "Free Muffin",
    },
    {
      id: 16,
      name: "Turkish Coffee",
      category: "International Coffee",
      image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd",
      price: 300,
      details: "Traditional finely ground coffee prepared in Turkish style.",
      offer: "10% OFF",
    },
    {
      id: 17,
      name: "Affogato",
      category: "Dessert Coffee",
      image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085",
      price: 320,
      details: "Espresso poured over vanilla ice cream.",
      offer: "Free Ice Cream Upgrade",
    },
    {
      id: 18,
      name: "Vietnamese Coffee",
      category: "International Coffee",
      image: "https://images.unsplash.com/photo-1511920170033-f8396924c348",
      price: 280,
      details: "Strong coffee served with condensed milk.",
      offer: "15% OFF",
    },
    {
      id: 19,
      name: "Pumpkin Spice Latte",
      category: "Seasonal Coffee",
      image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93",
      price: 310,
      details: "Seasonal latte with pumpkin spice flavors.",
      offer: "Free Cinnamon Topping",
    },
    {
      id: 20,
      name: "Nitro Cold Brew",
      category: "Premium Coffee",
      image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735",
      price: 350,
      details: "Cold brew infused with nitrogen for a creamy texture.",
      offer: "25% OFF",
    },
  ];

  return (
    <div style={{ padding: "30px" }}>
      <h1
        style={{
          textAlign: "center",
          fontSize: "50px",
          color: "#6F4E37",
          marginBottom: "30px",
        }}
      >
        ☕ Our Special Menu
      </h1>

      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "20px",
          justifyContent: "center",
        }}
      >
        {menuItems.map((coffee) => (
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