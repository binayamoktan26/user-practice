import express from "express";
import path from "path";
import fs from "fs";
import { config } from "process";
const app = express();
const PORT = 8000;
const __dirname = path.resolve();
// console.log(__dirname);

// app.use(express.static(__dirname + "Public"));
// using path
app.use(express.static(path.join(__dirname, "Public")));
app.use(express.urlencoded({ extended: true }));
app.get("/", (req, res) => {
  res.sendFile(__dirname + "/src/html/index.html");
});

app.get("/login", (req, res) => {
  res.sendFile(__dirname + "/src/html/login.html");
});
const userList = "userList.csv";
app.get("/register", (req, res) => {
  // console.log(req.query);
  res.sendFile(__dirname + "/src/html/register.html");
});

// send data and save

app.post("/register", (req, res) => {
  // console.log(req.body);
  const { name, email, password } = req.body;
  const str = `${name} ,${email} ,${password}\n`;
  console.log(str);
  fs.appendFile(userList, str, (error) => {
    error ? res.send(error) : res.redirect("/");
  });
});

app.listen(PORT, (error) => {
  error
    ? console.log(error)
    : console.log(`server is running at port http://localhost:${PORT}`);
});
