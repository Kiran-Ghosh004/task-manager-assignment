
// Store all tasks in an array
let tasks = [];

// Counter for generating unique task IDs
let taskCounter = 100;

// Get the HTML form
const taskForm = document.getElementById("taskForm");

// Get the toggle button
const toggleFormBtn = document.getElementById("toggleFormBtn");

// Show or hide the form
toggleFormBtn.addEventListener("click", function() {

    if (taskForm.hidden) {
        taskForm.hidden = false;
        toggleFormBtn.textContent = "Close";
    }
    else {
        taskForm.hidden = true;
        toggleFormBtn.textContent = "+ Add Task";
    }

});


// ---------------- HANDLE FORM SUBMISSION ----------------

taskForm.addEventListener("submit", function(event) {

    // Prevent page refresh
    event.preventDefault();

    // Get values from HTML inputs
    const employeeId = document.getElementById("employeeId").value.trim();
    const employeeName = document.getElementById("employeeName").value.trim();
    const taskDescription = document.getElementById("taskDescription").value.trim();
    const priority = document.getElementById("priority").value;

    // ---------------- VALIDATION ----------------

    // Check whether all fields are entered
    if (
        employeeId === "" ||
        employeeName === "" ||
        taskDescription === "" ||
        priority === ""
    ) {
        alert("All fields are required!");
        return;
    }

    // Validate Employee ID
    if (employeeId.length < 3) {
        alert("Employee ID must contain at least 3 characters!");
        return;
    }

    // Validate Employee Name
    const namePattern = /^[A-Za-z ]+$/;

    if (!namePattern.test(employeeName)) {
        alert("Employee Name should contain only alphabets and spaces!");
        return;
    }

    // Validate Task Description
    if (taskDescription.length < 10) {
        alert("Task Description must contain at least 10 characters!");
        return;
    }

    // ---------------- CREATE TASK OBJECT ----------------

    // Generate unique Task ID
    taskCounter++;

    const taskId = "T" + taskCounter;

    // Create a task object
    const task = {
        taskId: taskId,
        employeeId: employeeId,
        employeeName: employeeName,
        taskDescription: taskDescription,
        priority: priority,
        status: "Pending"
    };

    // Add task object to the tasks array
    tasks.push(task);

    // Display updated tasks and statistics
    displayTasks();

    // Display task details in console
    console.log("New Task:", task);
    console.log("All Tasks:", tasks);

    // Success message
    // alert("Task added successfully!");

    // Clear the form
    taskForm.reset();

    // Hide form after successful submission
    taskForm.hidden = true;
    toggleFormBtn.textContent = "+ Add Task";

});


// ---------------- DISPLAY TASKS ----------------

function displayTasks() {

    // Get the table body
    const tableBody = document.getElementById("taskTableBody");

    // Clear existing table rows
    tableBody.innerHTML = "";

    // Loop through all tasks
    tasks.forEach(function(task) {

        // Create a new table row
        const row = document.createElement("tr");

        // Create table cells
        const taskIdCell = document.createElement("td");
        const employeeNameCell = document.createElement("td");
        const descriptionCell = document.createElement("td");
        const priorityCell = document.createElement("td");
        const statusCell = document.createElement("td");
        const actionCell = document.createElement("td");

        // Insert task details into cells
        taskIdCell.textContent = task.taskId;
        employeeNameCell.textContent = task.employeeName;
        descriptionCell.textContent = task.taskDescription;
        priorityCell.textContent = task.priority;
        statusCell.textContent = task.status;

        // ---------------- PRIORITY HIGHLIGHTING ----------------

        if (task.priority === "High") {
            priorityCell.style.color = "red";
        }
        else if (task.priority === "Medium") {
            priorityCell.style.color = "orange";
        }
        else if (task.priority === "Low") {
            priorityCell.style.color = "green";
        }

        // ---------------- UPDATE BUTTON ----------------

        const updateButton = document.createElement("button");

        updateButton.textContent = "Update";
        updateButton.setAttribute("data-id", task.taskId);

        // Add event listener to Update button
        updateButton.addEventListener("click", function() {
            updateTask(this.dataset.id);
        });

        // ---------------- DELETE BUTTON ----------------

        const deleteButton = document.createElement("button");

        deleteButton.textContent = "Delete";
        deleteButton.setAttribute("data-id", task.taskId);

        // Add event listener to Delete button
        deleteButton.addEventListener("click", function() {
            deleteTask(this.dataset.id);
        });

        // Add buttons to action cell
        actionCell.appendChild(updateButton);
        actionCell.appendChild(deleteButton);

        // Add cells to the row
        row.appendChild(taskIdCell);
        row.appendChild(employeeNameCell);
        row.appendChild(descriptionCell);
        row.appendChild(priorityCell);
        row.appendChild(statusCell);
        row.appendChild(actionCell);

        // Add row to the table
        tableBody.appendChild(row);

    });


    // ---------------- TASK STATISTICS ----------------

    // Calculate total tasks
    const total = tasks.length;

    // Calculate completed tasks
    const completed = tasks.filter(function(task) {
        return task.status === "Completed";
    }).length;

    // Update task counts in HTML
    document.getElementById("totalTasks").textContent = total;
    document.getElementById("completedTasks").textContent = completed;

}


// ---------------- UPDATE TASK ----------------

function updateTask(taskId) {

    // Find the task using its ID
    const task = tasks.find(function(t) {
        return t.taskId === taskId;
    });

    // Update status
    if (task && task.status === "Pending") {
        task.status = "Completed";
    }

    // Refresh table and statistics
    displayTasks();

}


// ---------------- DELETE TASK ----------------

function deleteTask(taskId) {

    // Remove the task from the array
    tasks = tasks.filter(function(task) {
        return task.taskId !== taskId;
    });

    // Refresh table and statistics
    displayTasks();

}
