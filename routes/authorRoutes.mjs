import express from "express";
import { authors } from "../data/authors.mjs";
const router = express.Router();

//create
router.post("/", (req, res) => {
  const { name } = req.body;

  if (!name) {
    return res.status(400).send("Name are required");
  }

  const id = (authors.at(-1)?.id ?? 0) + 1;

  const newDBEntry = { id, name };

  authors.push(newDBEntry);
  res.status(201).redirect("/home");
});

//read
router.get("/", (req, res) => {
  res.json(authors);
});

//put
router.put("/:id", (req, res) => {
  let id = Number(req.params.id);
  const i = authors.findIndex(c => c.id === id);
  if (i === -1) return res.status(404).json({ msg: "Author not found" });
  
  const{ name } = res.body;
  if( name !== undefined) authors[i].userId = Number(userId);

  res.json({ msg: "Author Updated", item: authors[i]});
});

//delete
router.delete("/:id", (req, res) => {
  let id = Number(req.params.id);
  const i = authors.findIndex(c => c.id === id);

  if (i === -1) return res.status(404).json({ msg: "Author not found" }); 
  
  authors.splice(i, 1);
  res.json({ msg: "Author deleted" });
});

export default router;