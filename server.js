const express = require("express");
const fs = require("fs");

const app = express();
app.use(express.json());
app.use(express.static("public"));

app.post("/register", (req, res) => {
  const { username, id } = req.body;

  let users = JSON.parse(fs.readFileSync("users.json"));

  users.push({
    username,
    id,
    time: new Date().toLocaleString()
  });

  fs.writeFileSync("users.json", JSON.stringify(users, null, 2));

  res.send({ success: true });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log("Server running...");
});