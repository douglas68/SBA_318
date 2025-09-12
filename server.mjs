// Imports
import express from "express";
import log from "./middleware/logging.mjs";
import globalErr from "./middleware/globalErr.mjs";
import routes from "./routes/quoteRuotes.mjs";
import fs from "fs";


//SETUP
const app = express();
const PORT = 3000;

app.use(express.static("./styles"));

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

//ROUTES    
app.use("/", routes);
app.get("/home", (req, res) => {
  let option = {
    title: "Bandits Grotto",
    content:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.",
    img: "https://m.media-amazon.com/images/I/619HhG5MELL._AC_SX679_.jpg",
  };

  res.render("home", option);
});

app.get("/form", (req, res) => {
  let option = {
    title: "Name Form",
    content: "Your Username:",
  };
  res.render("form", option);
});

app.post("/some", (req, res) => {
  res.send("success");
});


//GLOBAL ERR HANDLING
app.use(globalErr);

//LISTENER
app.listen(PORT, () => {
    console.log(`Server running on Port: ${PORT}`);
});