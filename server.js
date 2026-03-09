const express = require("express");
const fs = require("fs");

const app = express();
app.use(express.json());
app.use(express.static(__dirname));

app.post("/send", (req, res) => {
    const text = req.body.text;
    fs.appendFileSync("dane.txt", text + "\n"); // zapis do pliku
    console.log("Otrzymano:", text);
    res.send("ok");
});

app.listen(3000, () => {
    console.log("Serwer działa na http://localhost:3000");
});