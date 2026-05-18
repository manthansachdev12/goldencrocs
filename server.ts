import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Mock Database
  const products = [
    { id: 1, name: "Premium Wireless Headphones", description: "Noise-cancelling over-ear headphones with 40h battery life.", price: 299.99, stock: 15 },
    { id: 2, name: "Smart Fitness Watch", description: "Waterproof watch with heart rate monitor and GPS.", price: 149.50, stock: 25 },
    { id: 3, name: "Mechanical Gaming Keyboard", description: "RGB backlit keyboard with tactile switches.", price: 89.99, stock: 10 },
    { id: 4, name: "Ergonomic Office Chair", description: "Breathable mesh chair with lumbar support.", price: 249.00, stock: 5 },
  ];

  const orders = [
    { id: "45321", userId: 1, status: "Out for delivery", items: [{ productId: 1, quantity: 1 }], total: 299.99, createdAt: "2026-04-05T10:00:00Z" },
    { id: "99887", userId: 1, status: "Processing", items: [{ productId: 2, quantity: 1 }], total: 149.50, createdAt: "2026-04-07T14:30:00Z" },
  ];

  const tickets: any[] = [];

  // API Routes
  app.get("/api/products", (req, res) => {
    res.json(products);
  });

  app.get("/api/orders/:id", (req, res) => {
    const order = orders.find(o => o.id === req.params.id);
    if (order) {
      res.json(order);
    } else {
      res.status(404).json({ error: "Order not found" });
    }
  });

  app.post("/api/returns", (req, res) => {
    const { orderId, reason } = req.body;
    const order = orders.find(o => o.id === orderId);
    if (!order) return res.status(404).json({ error: "Order not found" });
    
    // In a real app, we'd create a return record
    res.json({ message: "Return request submitted successfully", returnId: "RET-" + Math.random().toString(36).substr(2, 9) });
  });

  app.post("/api/support-ticket", (req, res) => {
    const { subject, message, history } = req.body;
    const ticket = {
      id: "TKT-" + Math.random().toString(36).substr(2, 9),
      subject,
      message,
      history,
      status: "Open",
      createdAt: new Date().toISOString()
    };
    tickets.push(ticket);
    res.json({ message: "Support ticket created", ticketId: ticket.id });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
