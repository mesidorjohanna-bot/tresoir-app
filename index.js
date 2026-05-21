import express from "express";

const app = express();
const port = process.env.PORT || 3000;

// Static files
app.use(express.static("public"));

// View engine
app.set("view engine", "ejs");

// Routes
app.get("/", (req, res) => res.render("index"));
app.get("/about", (req, res) => res.render("about"));
app.get("/tresor", (req, res) => res.render("tresor"));
app.get("/contact", (req, res) => res.render("contact"));
app.get("/services", (req, res) => res.render("services"));

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
