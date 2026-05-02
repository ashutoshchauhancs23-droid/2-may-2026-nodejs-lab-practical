
write code for crud operation using json file to store data hints get post put/patch delete

const express = require("express");
const fs = require("fs");
const app = express();

app.use(express.json());

const FILE = "data.json";

// helper to read file
const readData = () => {
  if (!fs.existsSync(FILE)) return [];
  return JSON.parse(fs.readFileSync(FILE));
};

// helper to write file
const writeData = (data) => {
  fs.writeFileSync(FILE, JSON.stringify(data, null, 2));
};

// GET all data
app.get("/items", (req, res) => {
  res.json(readData());
});

// GET single item
app.get("/items/:id", (req, res) => {
  const data = readData();
  const item = data.find(i => i.id == req.params.id);
  item ? res.json(item) : res.status(404).send("Not found");
});

// POST (create)
app.post("/items", (req, res) => {
  const data = readData();
  const newItem = { id: Date.now(), ...req.body };
  data.push(newItem);
  writeData(data);
  res.json(newItem);
});

// PUT (update full)
app.put("/items/:id", (req, res) => {
  let data = readData();
  data = data.map(i =>
    i.id == req.params.id ? { id: i.id, ...req.body } : i
  );
  writeData(data);
  res.send("Updated");
});

// PATCH (update partial)
app.patch("/items/:id", (req, res) => {
  let data = readData();
  data = data.map(i =>
    i.id == req.params.id ? { ...i, ...req.body } : i
  );
  writeData(data);
  res.send("Partially Updated");
});

// DELETE
app.delete("/items/:id", (req, res) => {
  let data = readData();
  data = data.filter(i => i.id != req.params.id);
  writeData(data);
  res.send("Deleted");
});

app.listen(3000, () => console.log("Server running on port 3000"));