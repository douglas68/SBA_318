// Imports
import express from "express";


//SETUP
const app = express();
const PORT = 3000;

//MIDDLEWARE    

//ROUTES    

//HATEOS???

//GLOBAL ERR HANDLING
app.use((req, res) => {
  // res.status(404).res.json({ msg: "Resource Not Found" });
  next(error(404, "Resource Not Found"));
});

app.use(function (err, req, res, next) {
  res.status(err.status || 500).json({ msg: `❌ Error - ${err.message}` });
});

//LISTENER
app.listen(PORT, () => {
    console.log(`Server running on Port: ${PORT}`);
});