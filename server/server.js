const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

let jobs = [];

app.get("/api/jobs", (req, res) => {
  res.json(jobs);
});

app.post("/api/jobs", (req, res) => {
  const job = { id: Date.now(), ...req.body };
  jobs.push(job);
  res.status(201).json(job);
});

app.listen(5000, () => console.log("Server running on port 5000"));