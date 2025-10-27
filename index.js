import express from "express";
import pkg from "pg";
const { Client } = pkg;

const app = express();

// Database connection
const db = new Client({
  user: "Unitech_admin",
  host: "localhost",
  database: "BookNotes",
  password: "DB@mithumith",
  port: 5432,
});
//set view engine
app.set("view engine", "ejs");

//connect db
db.connect()
  .then(() => console.log("Connected to database ✅"))
  .catch((err) => console.error("DB connection error ❌:", err.stack));

// Get data from DB
app.get("/", async (req, res)=>{
    try{
        const result = await db.query("SELECT * FROM books ORDER BY id ASC");
        res.render("index", { books: result.rows })
    }catch(err){
        console.log("Error fetching books: ", err);
        res.status(500).json({error: "Internal server error"});
    }
});


// Static files
app.use(express.static("public"));

// Express server
app.listen(3000, () => {
  console.log("App is running on port 3000!");
});
