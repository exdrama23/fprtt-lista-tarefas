const taskForm = document.getElementById("taskForm");
const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");

taskForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const text = taskInput.value.trim();

    if (!text) {
        taskInput.focus();
        return;
    }

    const item = document.createElement("li");
    const label = document.createElement("span");
    const removeButton = document.createElement("button");

    label.textContent = text;
    removeButton.type = "button";

    removeButton.textContent = "×";
    removeButton.setAttribute("aria-label", `Remover tarefa: ${text}`);
    removeButton.title = "Remover tarefa";
    removeButton.addEventListener("click", () => item.remove());
    
    item.append(label, removeButton);
    taskList.append(item);
    taskForm.reset();
    taskInput.focus();
});
