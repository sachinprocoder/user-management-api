const express = require("express")
const app = express()

const port = 3000

app.listen(port, () => {
    console.log(`listening on port ${port}`);
    
})

app.set("view engine", "ejs")
app.set("views", Path.join(__dirname, "/views")) // Aisa karne se hum kisi dusari dir. me rahte hue bhi dusari dir. ke folder ko run kar sakte hai ese -> nodemon EJSdir/index.js
app.get("/",(req, res) => {
    res.render("home.ejs")  //yha hum "home" bhi likh sakte hain . render ka kaam hi hai file ko find karke uske according response send karna.
})

app.get("/ig/:username",(req, res) => {
    let followers = ["abhay","rohit","bob","alice"]
    let {username} = req.params
    res.render("instagram.ejs",{username , followers})
})

app.get("/rolldice", (req, res) => {
    let diceVal = Math.floor(Math.random()*6) +1;
    res.render("rollDice.ejs", { diceVal })
})