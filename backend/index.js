import express from "express";
import cors from "cors";

const app = express();
const PORT = process.env.PORT || 3000;

// middleware
app.use(cors());
app.use(express.json());

// health check
app.get("/", (req, res) => {
  res.json({
    status: "ok",
    message: "SaaS backend is running"
  });
});

// sample api
app.get("/api/test", (req, res) => {
  res.json({
    message: "API works!"
  });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
