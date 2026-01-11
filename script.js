var input = document.querySelector(".box .inp input");
var btn = document.querySelector(".box .inp button");
var content = document.querySelector(".box .content");
var tasks = document.querySelector(".box .content .tasks");
var close = document.querySelector(".content .tasks .second i");
var h2 = document.querySelector(".content .tasks .first label h2");


let sum = "";
let savedData = localStorage.getItem("tasks");
if (savedData) {
  sum = savedData;
  content.innerHTML = sum;
}


//btn click
btn.addEventListener("click", (dets) => {
  let idx = content.children.length;
  if (input.value !== "") {
    sum += `<div class="tasks">
                <div id="${idx}" class="insideTask">
                    <div class="first">
                        <label>
                        <input type="checkbox"class="big-radio">
                        <h2>${input.value}</h2>
                        </label>
                    </div>
                    <div class="second">
                        <i class="ri-close-fill"></i>
                    </div>
                </div>
                </div> `;
  }
  content.innerHTML = sum;
  localStorage.setItem("tasks", sum);
  input.value = "";
});


//content click
content.addEventListener("click", (dets) => {
  if (dets.target.className === "ri-close-fill") {
    dets.target.closest(".tasks").remove();
    // console.log(id);
    sum = content.innerHTML;
    localStorage.setItem("tasks", sum);
  }
  if (dets.target.type == "checkbox") {
    console.log(dets);
    let checkbox = dets.target;
    let h2 = dets.target.nextElementSibling;
    if (checkbox.checked) {
      h2.style.textDecoration = "line-through";
      checkbox.setAttribute("checked", "checked");
    } else {
      h2.style.textDecoration = "none";
      checkbox.removeAttribute("checked");
    }
  }
  sum = content.innerHTML;
  localStorage.setItem("tasks", sum);
});
