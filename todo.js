let input = document.querySelector("input");
let submitBtn = document.querySelector("button");
let ulItem = document.querySelector("ul");

submitBtn.addEventListener("click", function () {
  let li = document.createElement("li");
  li.innerText = input.value;

  let delBtn = document.createElement("button");
  delBtn.innerText = "Delete";

  li.appendChild(delBtn);
  ulItem.appendChild(li);
  input.value = "";
});

ulItem.addEventListener("click", function (event) {
  if ((event.target.nodeName = "BUTTON")) {
    let item = event.target.parentElement;
    item.remove();
    console.log("Item Deleted");
  }
});
