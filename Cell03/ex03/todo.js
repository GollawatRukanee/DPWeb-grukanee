
const newButton = document.getElementById("newButton");
const ftList = document.getElementById("ft_list");

let todos = [];

function saveTodos() {
    document.cookie = "todos=" +
        encodeURIComponent(JSON.stringify(todos)) +
        "; max-age=31536000; path=/; SameSite=Lax";
}

function loadTodos() {
    const cookies = document.cookie.split(";");

    for (let cookie of cookies) {
        cookie = cookie.trim();

        if (cookie.startsWith("todos=")) {
            try {
                todos = JSON.parse(
                    decodeURIComponent(cookie.substring(6))
                );

                if (!Array.isArray(todos)) {
                    todos = [];
                }
            } catch {
                todos = [];
            }

            break;
        }
    }
}

function displayTodos() {
    ftList.innerHTML = "";

    todos.forEach(function(todo, index) {

        const div = document.createElement("div");

        div.className = "todo";
        div.textContent = todo;

        div.addEventListener("click", function() {

            const answer = confirm(
                "Do you want to delete this TO DO?"
            );

            if (answer) {
                todos.splice(index, 1);

                saveTodos();
                displayTodos();
            }

        });

        ftList.prepend(div);

    });
}

newButton.addEventListener("click", function() {

    const task = prompt("Enter a new TO DO:");

    if (task !== null && task.trim() !== "") {

        todos.unshift(task.trim());

        saveTodos();
        displayTodos();

    }

});

loadTodos();
displayTodos();
