/* ==========================================================================
   Smart To-Do List - Vanilla JavaScript
   Beginner-friendly, well-commented code using Local Storage for persistence
   ========================================================================== */

// Key used to store and retrieve tasks in the browser's Local Storage
const STORAGE_KEY = "smartTodoTasks";

// Application state
let tasks = [];
let currentFilter = "all"; // Possible values: "all", "pending", "completed"
let editingTaskId = null;

// DOM Elements
const taskForm = document.getElementById("taskForm");
const taskInput = document.getElementById("taskInput");
const inputError = document.getElementById("inputError");
const taskList = document.getElementById("taskList");
const emptyState = document.getElementById("emptyState");
const emptyTitle = document.getElementById("emptyTitle");
const emptyDescription = document.getElementById("emptyDescription");
const totalTasksCount = document.getElementById("totalTasksCount");
const completedTasksCount = document.getElementById("completedTasksCount");
const progressPercent = document.getElementById("progressPercent");
const progressTrack = document.getElementById("progressTrack");
const progressFill = document.getElementById("progressFill");
const filterButtons = document.querySelectorAll(".filter-btn");
const clearCompletedBtn = document.getElementById("clearCompletedBtn");

/**
 * Initializes the application when the DOM is fully loaded.
 * Loads saved tasks from Local Storage, attaches event listeners, and renders the UI.
 */
function initializeApp() {
  tasks = loadTasksFromStorage();
  attachEventListeners();
  renderApp();
}

/**
 * Attaches all global event listeners for the form, filter buttons, and clear action.
 */
function attachEventListeners() {
  // Handle adding a new task when the form is submitted
  taskForm.addEventListener("submit", handleFormSubmit);

  // Clear validation error while the user types
  taskInput.addEventListener("input", () => {
    if (taskInput.value.trim().length > 0) {
      clearInputError();
    }
  });

  // Handle switching between All, Pending, and Completed filters
  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const selectedFilter = button.dataset.filter;
      setActiveFilter(selectedFilter);
    });
  });

  // Handle clearing all completed tasks at once
  clearCompletedBtn.addEventListener("click", clearCompletedTasks);
}

/**
 * Loads tasks safely from browser Local Storage.
 * Returns an empty array if no tasks exist or if stored data is invalid.
 */
function loadTasksFromStorage() {
  try {
    const savedData = localStorage.getItem(STORAGE_KEY);
    if (!savedData) {
      return [];
    }

    const parsedData = JSON.parse(savedData);
    return Array.isArray(parsedData) ? parsedData : [];
  } catch (error) {
    console.error("Failed to load tasks from Local Storage:", error);
    return [];
  }
}

/**
 * Saves the current tasks array to browser Local Storage.
 */
function saveTasksToStorage() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  } catch (error) {
    console.error("Failed to save tasks to Local Storage:", error);
  }
}

/**
 * Handles form submission to validate input and add a new task.
 * @param {SubmitEvent} event
 */
function handleFormSubmit(event) {
  event.preventDefault();

  const taskText = taskInput.value.trim();

  if (taskText === "") {
    showInputError("Please enter a task before adding.");
    taskInput.focus();
    return;
  }

  addTask(taskText);
  editingTaskId = null;
  taskInput.value = "";
  clearInputError();
  taskInput.focus();
}

/**
 * Displays a validation error message below the task input.
 * @param {string} message
 */
function showInputError(message) {
  inputError.textContent = message;
  taskInput.classList.add("has-error");
}

/**
 * Clears the validation error message and error styling.
 */
function clearInputError() {
  inputError.textContent = "";
  taskInput.classList.remove("has-error");
}

/**
 * Creates a new task object, saves it, and updates the UI.
 * @param {string} text - The description of the task.
 */
function addTask(text) {
  const newTask = {
    id: generateTaskId(),
    text: text,
    completed: false,
    createdAt: Date.now()
  };

  // Add newest task to the top of the list
  tasks.unshift(newTask);
  saveTasksToStorage();
  renderApp();
}

/**
 * Generates a unique ID string for each task.
 * @returns {string}
 */
function generateTaskId() {
  return `task-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
}

/**
 * Toggles a task's completed state between true and false.
 * @param {string} taskId
 */
function toggleTaskCompletion(taskId) {
  tasks = tasks.map((task) => {
    if (task.id === taskId) {
      return { ...task, completed: !task.completed };
    }
    return task;
  });

  saveTasksToStorage();
  renderApp();
}

/**
 * Enters inline edit mode for a specific task.
 * @param {string} taskId
 */
function startEditingTask(taskId) {
  clearInputError();
  editingTaskId = taskId;
  renderTaskList();

  // Focus the inline edit input and place the cursor at the end
  const activeEditInput = document.querySelector(".edit-input");
  if (activeEditInput) {
    activeEditInput.focus();
    const textLength = activeEditInput.value.length;
    activeEditInput.setSelectionRange(textLength, textLength);
  }
}

/**
 * Saves the updated text for a task being edited.
 * @param {string} taskId
 * @param {string} updatedText
 */
function saveTaskEdit(taskId, updatedText) {
  const trimmedText = updatedText.trim();

  // Prevent saving an empty task name
  if (trimmedText === "") {
    inputError.textContent = "Task text cannot be empty.";
    const activeEditInput = document.querySelector(".edit-input");
    if (activeEditInput) {
      activeEditInput.classList.add("has-error");
      activeEditInput.focus();
    }
    return;
  }

  tasks = tasks.map((task) => {
    if (task.id === taskId) {
      return { ...task, text: trimmedText };
    }
    return task;
  });

  editingTaskId = null;
  clearInputError();
  saveTasksToStorage();
  renderApp();
}

/**
 * Cancels inline editing without modifying the task.
 */
function cancelTaskEdit() {
  editingTaskId = null;
  clearInputError();
  renderTaskList();
}

/**
 * Deletes a task after a brief fade-out animation.
 * @param {string} taskId
 * @param {HTMLElement} listItemElement
 */
function deleteTask(taskId, listItemElement) {
  if (editingTaskId === taskId) {
    editingTaskId = null;
  }

  if (listItemElement) {
    listItemElement.classList.add("removing");
    setTimeout(() => {
      removeTaskById(taskId);
    }, 200);
  } else {
    removeTaskById(taskId);
  }
}

/**
 * Removes a task from the state array, saves to Local Storage, and re-renders.
 * @param {string} taskId
 */
function removeTaskById(taskId) {
  tasks = tasks.filter((task) => task.id !== taskId);
  saveTasksToStorage();
  renderApp();
}

/**
 * Removes all tasks currently marked as completed.
 */
function clearCompletedTasks() {
  tasks = tasks.filter((task) => !task.completed);
  if (editingTaskId && !tasks.some((task) => task.id === editingTaskId)) {
    editingTaskId = null;
  }
  saveTasksToStorage();
  renderApp();
}

/**
 * Updates the active filter and refreshes the UI.
 * @param {string} filterName - "all", "pending", or "completed"
 */
function setActiveFilter(filterName) {
  currentFilter = filterName;
  editingTaskId = null;
  clearInputError();

  filterButtons.forEach((button) => {
    const isActive = button.dataset.filter === filterName;
    button.classList.toggle("active", isActive);
    button.setAttribute("aria-pressed", String(isActive));
  });

  renderTaskList();
}

/**
 * Returns the subset of tasks matching the currently selected filter.
 * @returns {Array}
 */
function getFilteredTasks() {
  if (currentFilter === "pending") {
    return tasks.filter((task) => !task.completed);
  }

  if (currentFilter === "completed") {
    return tasks.filter((task) => task.completed);
  }

  return tasks;
}

/**
 * Re-renders the entire application UI: task statistics and task list.
 */
function renderApp() {
  updateTaskStatistics();
  renderTaskList();
}

/**
 * Updates the Total Tasks counter, Completed Tasks counter, progress bar,
 * and visibility of the Clear Completed button.
 */
function updateTaskStatistics() {
  const totalCount = tasks.length;
  const completedCount = tasks.filter((task) => task.completed).length;
  const percentage = totalCount === 0 ? 0 : Math.round((completedCount / totalCount) * 100);

  totalTasksCount.textContent = totalCount;
  completedTasksCount.textContent = completedCount;
  progressPercent.textContent = `${percentage}%`;
  progressFill.style.width = `${percentage}%`;
  progressTrack.setAttribute("aria-valuenow", String(percentage));

  // Show "Clear Completed" button only when there is at least one completed task
  clearCompletedBtn.hidden = completedCount === 0;
}

/**
 * Renders the filtered list of tasks or displays the appropriate empty state.
 */
function renderTaskList() {
  const filteredTasks = getFilteredTasks();
  taskList.innerHTML = "";

  if (filteredTasks.length === 0) {
    showEmptyState();
    return;
  }

  emptyState.hidden = true;

  filteredTasks.forEach((task) => {
    const taskItem = createTaskElement(task);
    taskList.appendChild(taskItem);
  });
}

/**
 * Displays a contextual empty-state message based on the active filter.
 */
function showEmptyState() {
  emptyState.hidden = false;

  if (tasks.length === 0) {
    emptyTitle.textContent = "No tasks yet";
    emptyDescription.textContent = "Add your first task above to get started.";
  } else if (currentFilter === "pending") {
    emptyTitle.textContent = "No pending tasks";
    emptyDescription.textContent = "Great job! Every task is completed.";
  } else if (currentFilter === "completed") {
    emptyTitle.textContent = "No completed tasks";
    emptyDescription.textContent = "Mark a task as completed to see it here.";
  }
}

/**
 * Builds and returns an <li> DOM element for a single task (either view or edit mode).
 * @param {Object} task
 * @returns {HTMLLIElement}
 */
function createTaskElement(task) {
  const listItem = document.createElement("li");
  listItem.className = `task-item${task.completed ? " completed" : ""}`;
  listItem.dataset.id = task.id;

  // Render inline edit view if this task is currently being edited
  if (editingTaskId === task.id) {
    return buildEditTaskView(listItem, task);
  }

  // Left section: checkbox + task text
  const mainSection = document.createElement("div");
  mainSection.className = "task-main";

  const checkboxBtn = document.createElement("button");
  checkboxBtn.type = "button";
  checkboxBtn.className = "task-checkbox";
  checkboxBtn.setAttribute(
    "aria-label",
    task.completed ? `Mark "${task.text}" as pending` : `Mark "${task.text}" as completed`
  );
  checkboxBtn.setAttribute("aria-pressed", String(task.completed));
  checkboxBtn.innerHTML = `
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <polyline points="20 6 9 17 4 12"></polyline>
    </svg>
  `;
  checkboxBtn.addEventListener("click", () => toggleTaskCompletion(task.id));

  const taskTextSpan = document.createElement("span");
  taskTextSpan.className = "task-text";
  taskTextSpan.textContent = task.text;

  mainSection.appendChild(checkboxBtn);
  mainSection.appendChild(taskTextSpan);

  // Right section: Edit and Delete action buttons
  const actionsSection = document.createElement("div");
  actionsSection.className = "task-actions";

  const editBtn = document.createElement("button");
  editBtn.type = "button";
  editBtn.className = "action-btn edit-btn";
  editBtn.setAttribute("aria-label", `Edit "${task.text}"`);
  editBtn.innerHTML = `
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
      <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
    </svg>
    <span>Edit</span>
  `;
  editBtn.addEventListener("click", () => startEditingTask(task.id));

  const deleteBtn = document.createElement("button");
  deleteBtn.type = "button";
  deleteBtn.className = "action-btn delete-btn";
  deleteBtn.setAttribute("aria-label", `Delete "${task.text}"`);
  deleteBtn.innerHTML = `
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <polyline points="3 6 5 6 21 6"></polyline>
      <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"></path>
      <path d="M10 11v6"></path>
      <path d="M14 11v6"></path>
      <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"></path>
    </svg>
    <span>Delete</span>
  `;
  deleteBtn.addEventListener("click", () => deleteTask(task.id, listItem));

  actionsSection.appendChild(editBtn);
  actionsSection.appendChild(deleteBtn);

  listItem.appendChild(mainSection);
  listItem.appendChild(actionsSection);

  return listItem;
}

/**
 * Builds the inline edit mode UI inside a task's <li> element.
 * Supports Save/Cancel buttons as well as Enter and Escape keyboard shortcuts.
 * @param {HTMLLIElement} listItem
 * @param {Object} task
 * @returns {HTMLLIElement}
 */
function buildEditTaskView(listItem, task) {
  const editInput = document.createElement("input");
  editInput.type = "text";
  editInput.className = "edit-input";
  editInput.value = task.text;
  editInput.maxLength = 160;
  editInput.setAttribute("aria-label", "Edit task text");

  editInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
      event.preventDefault();
      saveTaskEdit(task.id, editInput.value);
    } else if (event.key === "Escape") {
      event.preventDefault();
      cancelTaskEdit();
    }
  });

  const actionsSection = document.createElement("div");
  actionsSection.className = "task-actions";

  const saveBtn = document.createElement("button");
  saveBtn.type = "button";
  saveBtn.className = "action-btn save-btn";
  saveBtn.textContent = "Save";
  saveBtn.addEventListener("click", () => saveTaskEdit(task.id, editInput.value));

  const cancelBtn = document.createElement("button");
  cancelBtn.type = "button";
  cancelBtn.className = "action-btn cancel-btn";
  cancelBtn.textContent = "Cancel";
  cancelBtn.addEventListener("click", cancelTaskEdit);

  actionsSection.appendChild(saveBtn);
  actionsSection.appendChild(cancelBtn);

  listItem.appendChild(editInput);
  listItem.appendChild(actionsSection);

  return listItem;
}

// Start the app when the page finishes loading
document.addEventListener("DOMContentLoaded", initializeApp);
