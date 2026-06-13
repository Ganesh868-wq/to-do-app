window.onload = function() {
    document.getElementById("taskList").innerHTML =
        localStorage.getItem("tasks") || "";
};

function addTask() {

    const input = document.getElementById("taskInput");
    const taskText = input.value.trim();

    if(taskText === "") {
        alert("Please enter a task");
        return;
    }

    const li = document.createElement("li");

    li.innerHTML = `
        ${taskText}
        <button class="delete-btn">Delete</button>
    `;

    li.querySelector("button").addEventListener("click", function() {
        li.remove();
        localStorage.setItem("tasks", document.getElementById("taskList").innerHTML);
    });

    document.getElementById("taskList").appendChild(li);

    localStorage.setItem("tasks", document.getElementById("taskList").innerHTML);

    input.value = "";
}