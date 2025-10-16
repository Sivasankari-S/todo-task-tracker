function addtask() {
    const taskInput = document.getElementById("task-input");
    const taskText = taskInput.value;
    const taskList = document.getElementById("tasklist");
    const li = document.createElement("li");
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    const span = document.createElement("span");
    span.textContent = taskText;

    checkbox.onchange = () => {
        if (checkbox.checked) {
            span.style.textDecoration = "line-through";
            span.style.color = "gray";
        } else {
            span.style.textDecoration = "none";
            span.style.color = "black";
        }
    }

    const deleteButton = document.createElement("button");
    deleteButton.textContent = "X";
    deleteButton.onclick = () => {
        taskList.removeChild(li);
    };

    li.appendChild(checkbox);
    li.appendChild(span);
    li.appendChild(deleteButton);
    taskList.appendChild(li);

    taskInput.value = "";
}