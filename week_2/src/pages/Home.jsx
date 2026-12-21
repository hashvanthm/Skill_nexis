import ProductCard from "../components/ProductCard.jsx";

const products = [
  {
    id: 1,
    name: "Mechanical Keyboard",
    price: 79,
    description: "Tactile switches with compact 75% layout.",
  },
  {
    id: 2,
    name: "Wireless Mouse",
    price: 49,
    description: "Lightweight ergonomic design with fast charging.",
  },
];

export default function Home() {
  return (
    <section>
      <h1 style={{ marginBottom: "1rem" }}>Products</h1>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
          gap: "1rem",
        }}
      >
        {products.map((item) => (
          <ProductCard
            key={item.id}
            name={item.name}
            price={item.price}
            description={item.description}
          />
        ))}
      </div>
    </section>
  );
}
