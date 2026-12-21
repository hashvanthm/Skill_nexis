import Product from "../models/Product.js";
import Order from "../models/Order.js";

const starterProducts = [
  {
    title: "Mechanical Keyboard",
    description: "Compact 75% tactile switches for fast coding.",
    price: 79,
    stock: 25,
  },
  {
    title: "Wireless Ergonomic Mouse",
    description: "Low-latency sensor with USB-C charging.",
    price: 49,
    stock: 40,
  },
  {
    title: "USB-C Multiport Hub",
    description: "HDMI 4K, 100W PD pass-through, and SD card reader.",
    price: 39,
    stock: 30,
  },
];

export async function getProducts(req, res) {
  try {
    let products = await Product.find();
    if (products.length === 0) {
      products = await Product.insertMany(starterProducts);
    }
    return res.json(products);
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
}

export async function createOrder(req, res) {
  try {
    const { items } = req.body;
    if (!Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ message: "Cart items are required" });
    }

    const total = items.reduce(
      (sum, item) => sum + Number(item.price) * Number(item.quantity),
      0
    );

    const order = await Order.create({
      userId: req.user.id,
      items,
      total,
    });

    return res.status(201).json(order);
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
}

export async function getMyOrders(req, res) {
  try {
    const orders = await Order.find({ userId: req.user.id }).sort({ createdAt: -1 });
    return res.json(orders);
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
}
