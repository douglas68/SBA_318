// Imports
import express from "express";
import log from "./middleware/logging.mjs";
import globalErr from "./middleware/globalErr.mjs";
import routes from "./routes/quoteRoutes.mjs";
import fs from "fs";
import authorRoutes from "./routes/authorRoutes.mjs";
import commentRoutes from "./routes/commentRoutes.mjs";
import { quotes } from "./data/quotes.mjs";


//SETUP
const app = express();
const PORT = 3000;

app.use(express.static("."));



//Template
app.engine("quotes", (filePath, options, callback) => {
  fs.readFile(filePath, (err, content) => {
    if (err) return callback(err);

    let rendered;

    if (options.img) {
      rendered = content
        .toString()
        .replaceAll("#title#", options.title)
        .replace("#content#", options.content)
        .replace("#img#", options.img);
    } else {
      rendered = content
        .toString()
        .replaceAll("#title#", options.title)
        .replace("#content#", options.content);
    }

    return callback(null, rendered);
  });
});

app.set("views", "./views"); 
app.set("view engine", "quotes");




//MIDDLEWARE    
app.use(log);
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

//ROUTES    
app.use("/api/quotes", routes);
app.use("/api/comments", commentRoutes);
app.use("/api/authors", authorRoutes);

// Homepage
app.get("/home", (req, res) => {
  let option = {
    title: "Quote generator",
    content:
      "Welcome to the Quote Generator. Tap Form to add yours",
  };

  res.render("home", option);
});


/////////Quote Page
app.get("/form", (req, res) => {
  let option = {
    title: "Enter author first and then quote here",
    content: "",
  };
  res.render("form", option);
});

app.post("/api/quotes", (req, res) => {
const {author, content} = req.body;

const id = (quotes.at(-1)?.id ?? 0) + 1;
quotes.push({ id, author, content });

res.redirect("/home");
});


app.get("/author", (req, res) => {
  res.render("author", { title: "Add Author", content: "" });
});



app.get("/comment", (req, res) => {
  res.render("comment", { title: "Add Comment", content: "" });
});


//GLOBAL ERR HANDLING
app.use(globalErr);

//LISTENER
app.listen(PORT, () => {
    console.log(`Server running on Port: ${PORT}`);
});