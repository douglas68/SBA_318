import express from "express";
import { quotes } from "../data/quotes.mjs";
const router = express.Router();

router
    .route("/")
    .get((req, res) =>{
        res.json(quotes);
        res.send("This is the Home Page"); 
    })
    .post((req,res) =>{
        res.send(`Posted Quote`)
    });

    router
        .route("/:id")
        .put((req, res) => {
            res.send(`Put Route: Param value ${req.params.id}`);
        })
        .delete((req,res) =>{
            res.send(`Delete Route: Param value ${req.params.id}`)
        }
    );


    export default router;

