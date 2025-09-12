import express from "express";
import { quotes } from "../data/quotes.mjs";

const router = express.Router();

//create
router.post("/", (req, res) => {
  let { name } = req.body;

  let newDBEntry = {
    id: quotes.length,
    name,
  };

  quotes.push(newDBEntry);

  res.status(201).redirect("/home");
});

//read
router.get("/", (req, res) => {
  res.json(quotes);
});

//put
router.put("/:id", (req, res) => {
  let id = Number(req.params.id);

  quotes.splice(id, 1, { id, name: req.body.name });

  res.json({ msg: "Quote Updated", item: req.body });
});

//delete
router.delete("/:id", (req, res) => {
  let id = Number(req.params.id);

  quotes.splice(id, 1);

  res.json({ msg: "Quote deleted" });
});



export default router;

