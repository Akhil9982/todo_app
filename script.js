let addTaskBtn = document.querySelector("#addTaskBtn");
let addTaskFormContainer = document.querySelector("#addTaskFormContainer");
let noTasks = document.querySelector("#no-tasks");
let tasksContainer = document.querySelector("#tasks-container");
let todoHeader = document.querySelector("#todo-header");
let addTaskForm = document.querySelector("form");
let closeBtn = document.querySelector("#close");

function closeForm() {
  closeBtn.addEventListener("click", (e) => {
    e.preventDefault();
    addTaskFormContainer.classList.add("hidden");
    addTaskFormContainer.classList.remove("flex");
    todoHeader.classList.remove("hidden");
    todoHeader.classList.add("flex");
    noTasks.classList.add("flex");
    noTasks.classList.remove("hidden");
    addTaskBtn.classList.remove("hidden");
    addTaskBtn.classList.add("flex");
    addTaskForm.reset();
  });
}

function addTasksForm() {
  addTaskForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const todo = document.querySelector("#todoInput").value;
    const label = document.querySelector("#label").value;
    let priority = document.querySelector("#priority").value;

    tasksContainer.classList.remove("hidden");
    tasksContainer.classList.add("flex");
    const task = document.createElement("div");
    task.className =
      "task w-full max-w-md bg-indigo-500 text-white p-3 rounded-2xl";

    // Top Container
    const topContainer = document.createElement("div");
    topContainer.className = "flex items-start gap-5";

    // Delete Button
    const deleteBtn = document.createElement("button");
    deleteBtn.type = "button";

    // Delete Icon
    const deleteIcon = document.createElement("i");
    deleteIcon.className = "fa-regular fa-circle-xmark";

    deleteBtn.addEventListener("click", () => {
      task.remove();
      if (totalTasks === 0) {
        noTasks.classList.remove("hidden");
        noTasks.classList.add("flex");

        tasksContainer.classList.add("hidden");
      }
    });

    // Append icon to button
    deleteBtn.appendChild(deleteIcon);

    // Task Title
    const taskTitle = document.createElement("h2");
    taskTitle.className = "text-xl";
    taskTitle.textContent = `${todo}`;

    // Checkbox Label
    const checkboxLabel = document.createElement("label");

    checkboxLabel.className = "mt-0.5 ml-auto";

    // Checkbox Input
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.name = "notifyCheckbox";
    const currentTask = task;

    checkbox.addEventListener("change", (event) => {
      if (event.currentTarget.checked) {
        task.classList.add("opacity-50", "scale-[0.98]", "mt-4");
        taskTitle.classList.add("line-through");

        // Create divider line if it doesn't exist
        let completedDivider = document.querySelector("#completed-divider");

        if (!completedDivider) {
          completedDivider = document.createElement("hr");
          completedDivider.id = "completed-divider";
          completedDivider.className =
            "my-4 border-t border-gray-300 w-full max-w-md";

          tasksContainer.appendChild(completedDivider);
        }

        // Move completed task below divider
        tasksContainer.appendChild(task);

      } else {
        task.classList.remove("opacity-50", "scale-[0.98]", "mt-4");
        taskTitle.classList.remove("line-through");

        // Move active task above divider
        const completedDivider = document.querySelector("#completed-divider");

        if (completedDivider) {
          tasksContainer.insertBefore(task, completedDivider);
        }
      }
    });

    // Append checkbox to label
    checkboxLabel.appendChild(checkbox);
    // Move completed task below divider
    tasksContainer.appendChild(task);

    // Append elements to top container
    topContainer.appendChild(deleteBtn);
    topContainer.appendChild(taskTitle);
    topContainer.appendChild(checkboxLabel);

    // Category Container
    const categoryContainer = document.createElement("div");
    categoryContainer.id = "category";
    categoryContainer.className = "flex flex-col justify-between py-1.5 ml-10";

    // Category Text
    const categoryText = document.createElement("p");
    categoryText.className = "text-sm font-bold";
    categoryText.textContent = `${label}`;

    // Priority Text
    const priorityText = document.createElement("p");
    if (priority === "0") {
      priority = "Low";
      console.log(priority);
      priorityText.className = "mt-2 text-sm rounded w-10 bg-blue-600 p-1";
    } else if (priority === "1") {
      priority = "Medium";
      console.log(priority);
      priorityText.className = "mt-2 text-sm rounded w-15 bg-purple-600 p-1";
    } else {
      priority = "High";
      console.log(priority);
      priorityText.className = "mt-2 text-sm rounded w-10 bg-red-600 p-1";
    }

    priorityText.textContent = `${priority}`;

    // Append category items
    categoryContainer.appendChild(categoryText);
    categoryContainer.appendChild(priorityText);

    // Append everything to task card
    task.appendChild(topContainer);
    task.appendChild(categoryContainer);

    // Finally append to tasks container
    document.querySelector("#tasks-container").appendChild(task);
    addTaskForm.reset();
    addTaskFormContainer.classList.add("hidden");
    addTaskFormContainer.classList.remove("flex");
    todoHeader.classList.remove("hidden");
    todoHeader.classList.add("flex");
    addTaskBtn.classList.remove("hidden");
    addTaskBtn.classList.add("flex");
  });
}

addTaskBtn.addEventListener("click", () => {
  addTaskFormContainer.classList.remove("hidden");
  addTaskFormContainer.classList.add("flex");
  noTasks.classList.add("hidden");
  noTasks.classList.remove("flex");
  todoHeader.classList.add("hidden");
  addTaskBtn.classList.add("hidden");
});

addTasksForm();
closeForm();
