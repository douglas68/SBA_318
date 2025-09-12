import express from "express";
import { quotes } from "../data/quotes.mjs";

const router = express.Router();

//create
router.post("/", (req, res) => {
  const { author, content } = req.body;
  const id = (quotes.at(-1)?.id ?? 0)+1;
  const newDBEntry = {id, author, content};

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
  const i = quotes.findIndex(c => c.id === id);
  if (i === -1) return res.status(404).json({ msg: "Quote not found" });
  
  const{author, content } = res.body;
  quotes.splice(i, 1, { id, author, content });

  res.json({ msg: "Quote Updated", item: req.body });
});


//delete
router.delete("/:id", (req, res) => {
  let id = Number(req.params.id);
  const i = comments.findIndex(c => c.id === id);

  if (i === -1) return res.status(404).json({ msg: "Quote not found" }); 
  
  quotes.splice(i, 1);
  res.json({ msg: "quote deleted" });
});

export default router;

