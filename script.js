function addTask() {
  const input = document.getElementById("taskInput");
  const text = input.value.trim();
  const warning = document.getElementById("warning");

  if (text === "") {
    warning.style.display = "block"; 
    return;
  }

  warning.style.display = "none"; 

  const li = document.createElement("li");

  const span = document.createElement("span");
  span.textContent = text;
  span.onclick = () => li.classList.toggle("done");

  const actions = document.createElement("div");
  actions.className = "actions";

  const delBtn = document.createElement("button");
  delBtn.textContent = "❌";
  delBtn.className = "delete";
  delBtn.onclick = () => li.remove();

  actions.appendChild(delBtn);

  li.appendChild(span);
  li.appendChild(actions);

  document.getElementById("taskList").appendChild(li);

  input.value = "";
}
