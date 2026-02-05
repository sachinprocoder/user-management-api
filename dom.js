document
  .getElementById("changeTextButton")
  .addEventListener("click", function () {
    let paragraph = document.getElementById("myParagraph");
    paragraph.textContent = "The paragraph is changed";
  });

//Example 2

document
  .getElementById("highLightFirstCity")
  .addEventListener("click", function () {
    let citieslist = document.getElementById("citiesList");
    citieslist.firstElementChild.classList.add("highlight");
  });

//Example 3

document.getElementById("changeOrder").addEventListener("click", function () {
  let order = document.getElementById("coffeType");
  order.textContent = "Espresso";
  order.style.backgroundColor = "brown";
  order.style.padding = "5px";
});

// Example 4
document.getElementById("addNewItem").addEventListener("click", function () {
  let newItem = document.createElement("li");
  newItem.textContent = "Eggs";

  document.getElementById("shoppingList").appendChild(newItem);
});


// Example 5

document.getElementById("removeLastTask").addEventListener("click", function(){
    let taskList = document.getElementById("taskList");
    taskList.lastElementChild.remove();
});

// Example 6

document.getElementById("clickMeButton").addEventListener("click", function(){
    alert("Button Clicked")
});

// Example 7

document.getElementById("teaList").addEventListener("click", function(event){
    if (event.target && event.target.matches(".teaItem")){
      //event.target .matches(.className) - OPTIONAL HAI , HAMARA KAAM event.target SE BHI HO JAYEGA.
      // event.target .matches(.className) - KAI BAR HUM KAI SARI ALAG ALAG UNORDERED LIST BNA LETE HAI TO HUM NHI CHAHTE HAIN KI HUM UN LIST KO SELECT KAREN TO JIS LIST KO HAME SELECT KARNA HAI USKI CLASS KA NAME HUM MENTION KAR SAKTE HAIN
      alert("You Selected:" + event.target.textContent);
    }
    // event.target - EVENT KO TARGET KARTA HAI , HUM JIS ELEMENT YA TEXT PAR CLICK KARTE HAIN VO HI EVENT KA TARGET BAN JATA HAI 
});

//Example -8
document.getElementById("feedbackForm").addEventListener("submit", function(event){
  event.preventDefault();
  let feedback = document.getElementById("feedbackInput").value;
  console.log(feedback);
  document.getElementById("feedbackDisplay").textContent = `Feedback is: ${feedback}`;
});

//Example -9
document.addEventListener("DOMContentLoaded", function(){
  document.getElementById("domStatus").textContent = "DOM Fully loaded"
});

//Example -10
document.getElementById("toggleHighlight").addEventListener("click", function(){
  let descriptionText = document.getElementById("descriptionText");
  descriptionText.classList.toggle("highlight")})

  let input = document.createElement("input")
  let btn = document.createElement("button")
  input.placeholder="Enter your comment!"
  input.setAttribute("id","main")
  input.getAttribute("id")
  btn.innerText = "click me !"
  document.querySelector("body").append(input)
  document.querySelector("body").append(btn)
// let body = document.getElementByTagName("body")
// document.body.appendChild(input)
// document.body.appendChild(btn)

// let btn = document.createElement("button")
// document.querySelector("body").append("btn")
// btn.innerText = "Submit!"
// btn.addEventListener("submit",function(){
//   btn.backgroundColor = "yellow"
let bttn = document.createElement("button")
document.querySelector("body").append(bttn)
bttn.innerText="click me !"
bttn.addEventListener("click",()=>{
bttn.style.backgroundColor="blue"
})
