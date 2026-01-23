const express = require("express");
const db = require("./config/dbinfo");
const router = express.Router();

// Create a joke
router.post("/jokes", (req, res) => {
  let joke = req.body;
  let sql = "INSERT INTO jokes (question, answer, rating) VALUES (?, ?, ?)";
  let values = [joke.question, joke.answer, joke.rating];
  db.run(sql, values, function (err) {
    if (err) {
      res.status(500).send(err.message);
    } else {
      res.send("Joke has been added...");
    }
  });
});

// All jokes
router.get("/jokes", (req, res) => {
  let sql = "SELECT * FROM jokes";
  db.all(sql, [], (err, rows) => {
    if (err) {
      res.status(500).send(err.message);
    } else {
      res.send(rows);
    }
  });
});

// A single joke
router.get("/jokes/:id", (req, res) => {
  let sql = "SELECT * FROM jokes WHERE id = ?";
  db.get(sql, [req.params.id], (err, row) => {
    if (err) {
      res.status(500).send(err.message);
    } else {
      res.send(row);
    }
  });
});

// A random joke
router.get("/randomjokes", (req, res) => {
  let sql = "SELECT * FROM jokes ORDER BY RANDOM() LIMIT 1";
  db.get(sql, [], (err, row) => {
    if (err) {
      res.status(500).send(err.message);
    } else {
      res.send(row);
    }
  });
});

// Update a joke
router.put("/jokes/:id", (req, res) => {
  let joke = req.body;
  let sql = "UPDATE jokes SET question=?, answer=?, rating=? WHERE id=?";
  let values = [joke.question, joke.answer, joke.rating, req.params.id];
  db.run(sql, values, function (err) {
    if (err) {
      res.status(500).send(err.message);
    } else {
      res.send("Joke updated...");
    }
  });
});

// Delete a joke
router.delete("/jokes/:id", (req, res) => {
  let sql = "DELETE FROM jokes WHERE id=?";
  db.run(sql, [req.params.id], function (err) {
    if (err) {
      res.status(500).send(err.message);
    } else {
      res.send("Joke deleted...");
    }
  });
});

module.exports = router;
