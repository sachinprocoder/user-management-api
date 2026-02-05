const express = require("express");
const app = express();
const port = 8080;
const path = require("path");
const { v4: uuidv4 } = require('uuid')
const methodoverrride = require("method-override")

app.use(express.urlencoded({ extended: true }));
app.use(methodoverrride("_method"))

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use(express.static(path.join(__dirname, "public")));

app.listen(port, () => {
  console.log(`listening to port ${port}`);
});

let posts = [
  {
    id: uuidv4(),
    username: "sachin",
    content: "I love coding",
  },
  {
    id:uuidv4(),
    username: "swati",
    content: "I love js",
  },
  {
    id: uuidv4(),
    username: "rahulkumar",
    content: "I love js",
  },
];

app.get("/posts", (req, res) => {
  res.render("index.ejs", { posts });
});

app.get("/posts/new", (req, res) => {
  res.render("new.ejs");
});

app.post("/posts", (req, res) => {
  let { username, content } = req.body;
  let id = uuidv4()
  posts.push({ id,username, content });
  res.redirect("/posts");
});

app.get("/posts/:id", (req, res) => {
  let { id } = req.params;
  let post = posts.find((p) => id === p.id);
  res.render("show.ejs", { post });
});

app.patch("/posts/:id",(req,res) =>{
    let {id} = req.params
    let newContent = req.body.content
    let post = posts.find((p) => id === p.id)
    post.content = newContent
    
    res.render("edit.ejs",{ post})

})

app.get("/posts/:id/edit", (req,res) =>{
    let {id} = req.params
    let post = posts.find((p) => id === p.id)
    res.render("edit.ejs",{post})
})