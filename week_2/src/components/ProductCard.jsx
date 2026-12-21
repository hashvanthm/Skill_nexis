import { useState } from "react";
import styles from "./ProductCard.module.css";

export default function ProductCard({ name, price, description }) {
  const [quantity, setQuantity] = useState(0);

  return (
    <article className={styles.card}>
      <h3>{name}</h3>
      <p>{description}</p>
      <p className={styles.price}>${price}</p>
      <div className={styles.controls}>
        <button
          className={styles.btn}
          onClick={() => setQuantity((q) => Math.max(0, q - 1))}
        >
          -
        </button>
        <span>Qty: {quantity}</span>
        <button
          className={styles.btn}
          onClick={() => setQuantity((q) => q + 1)}
        >
          +
        </button>
      </div>
    </article>
  );
}
