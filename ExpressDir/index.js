const express = require("express");
const app = express(); //express ko require karne ke baad express function ko call/execute karna hoga jo ki kai sare functions ko use karne deta hai
//console.dir(app);
let port = 3000; //port 8080 bhi hota hai
// listen()  function user ki requests ko listen karta rahta hai . listening ko rokne ke liye -> ctrl+c press karna hota hai.
app.listen(port, () => {
  console.log(`app is listening on port ${port}`);
});
//app.use listen karke track kr rha hai ki ha hamare paas request aa rahi hain.  app.use request receive karta hai.
//   app.use()  sabhi requests ko receive karta hai aur same response bhejta hai .
// Agar hum chahte hain ki different requests ke liye different response aaye to hame app.get() method ka use karna hoga
/*
app.use((req, res) => {
  //console.log(req);
  console.log("request received");
  let code = "<h1>Fruits</h1><ul><li>Apple</li><li>Orange</li><li>Mango</li></ul>"
  res.send(code) //response send karne ke liye
});
*/
// ye req and res  do parameters express hi create karta hai

app.get("/",(req,res) => {
  res.send("hello i am root path!")
})
app.get("/apple",(req,res) => {
  res.send("You contacted apple path")
})
app.get("/orange",(req,res) => {
  res.send("You contacted orange path")
})


// app.use((req, res) => {
//   res.status(404).send("This path does not exist")
// })


app.post("/",(req, res) =>{
  res.send("You sent a post request to root")
})

//  ----------- path parameters--------
app.get("/:username/:id",(req, res) =>{
 // console.log(req.params);  
 //req.params  prints the parameters in form of object in terminal gitbash
  let {username , id} = req.params
  // request.parameters user ki request me diye gaye parameters ko leta hai aur usi ke according response karta hai.
// res.send(`Welcome to the page of @${username}.`)
 let htmlStr = `<h1>Welcome to the page of @${username}.</h1>`
  res.send(htmlStr)
})

// query string
// hopscoch me jake likhege --> localhost:3000/search?q=apple  || ?q="apple"  || ?q=apple&color=green
//  search ke baad hum jo bhi parameter likhte hain vo request object me store ho jata hai
app.get("/search", (req, res) => {
  let {q} = req.query
  if(!q) {
   res.send("<h1> Nothing searched.Query dosen't exist </h1>")
  }
  res.send(`<h1>search results for query:${q} </h1>`)
})