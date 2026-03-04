const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());
app.use(express.static("public"));

let products = [
  { id: 1, name: "Chocolate Cake", price: 500, description: "Rich chocolate delight" },
  { id: 2, name: "Black Forest", price: 550, description: "Creamy & soft" },
  { id: 3, name: "Red Velvet", price: 600, description: "Premium red velvet" },
  { id: 4, name: "Pineapple Cake", price: 450, description: "Fresh pineapple flavor" }
];

let orders = [];

/* PRODUCTS */
app.get("/api/products", (req, res) => {
  res.json(products);
});

/* PLACE ORDER */
app.post("/api/orders", (req, res) => {
  const { customerName, address, items } = req.body;

  const totalAmount = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const order = {
    orderId: orders.length + 1,
    customerName,
    address,
    items,
    totalAmount,
    date: new Date()
  };

  orders.push(order);
  res.json({ message: "Order placed!", order });
});

/* GET ORDERS */
app.get("/api/orders", (req, res) => {
  res.json(orders);
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});