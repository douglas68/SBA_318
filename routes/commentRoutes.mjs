import express from "express";
import { comments } from "../data/comments.mjs";
const router = express.Router();

//create
router.post("/", (req, res) => {
  const { userId, postId, body } = req.body;

  if (!userId || !postId || !body) {

    return res.status(400).send("userId, postId, and body are required");
  }

  const id = (comments.at(-1)?.id ?? 0) + 1;

  const newDBEntry = { id, userId: Number(userId), postId: Number(postId), body };

  comments.push(newDBEntry);
  res.status(201).redirect("/home");
});

//read
router.get("/", (req, res) => {
  res.json(comments);
});

//put
router.put("/:id", (req, res) => {
  let id = Number(req.params.id);
  const i = comments.findIndex(c => c.id === id);
  if (i === -1) return res.status(404).json({ msg: "Comment not found" });
  
  const{userId, postID, boyd } = res.body;
  if(userId !== undefined) comments[i].userId = Number(userId);
  if(postId !== undefined) comments[i].postId = Number(postID);
  if(body !== undefined) comments[i].body = body;
  res.json({ msg: "Comment Updated", item: req.body });
});

//delete
router.delete("/:id", (req, res) => {
  let id = Number(req.params.id);
  const i = comments.findIndex(c => c.id === id);

  if (i === -1) return res.status(404).json({ msg: "Comment not found" }); 
  
  comments.splice(i, 1);
  res.json({ msg: "Comment deleted" });
});

    export default router;