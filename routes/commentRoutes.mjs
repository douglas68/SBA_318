import express from "express";
import { comments } from "../data/comments.mjs";
const router = express.Router();

//create
router.post("/", (req, res) => {
  let { name } = req.body;

  let newDBEntry = {
    id: comments.length,
    name,
  };

  quotes.push(newDBEntry);

  res.status(201).redirect("/home");
});

//read
router.get("/", (req, res) => {
  res.json(comments);
});

//put
router.put("/:id", (req, res) => {
  let id = Number(req.params.id);

  comments.splice(id, 1, { id, name: req.body.name });

  res.json({ msg: "Comment Updated", item: req.body });
});

//delete
router.delete("/:id", (req, res) => {
  let id = Number(req.params.id);

  comments.splice(id, 1);

  res.json({ msg: "Comment deleted" });
});

    export default router;