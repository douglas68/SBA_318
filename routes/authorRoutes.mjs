import express from "express";
import { authors } from "../data/authors.mjs";
const router = express.Router();

//create
router.post("/", (req, res) => {
  let { name } = req.body;

  let newDBEntry = {
    id: authors.length,
    name,
  };

  quotes.push(newDBEntry);

  res.status(201).redirect("/home");
});

//read
router.get("/", (req, res) => {
  res.json(authors);
});

//put
router.put("/:id", (req, res) => {
  let id = Number(req.params.id);

  authors.splice(id, 1, { id, name: req.body.name });

  res.json({ msg: "Author Updated", item: req.body });
});

//delete
router.delete("/:id", (req, res) => {
  let id = Number(req.params.id);

  authors.splice(id, 1);

  res.json({ msg: "Author deleted" });
});


    export default router;