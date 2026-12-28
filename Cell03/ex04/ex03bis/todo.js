
$(document).ready(function() {

    const newButton = $("#newButton");
    const ftList = $("#ft_list");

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
        ftList.empty();

        todos.forEach(function(todo, index) {
            const div = $("<div></div>");

            div.addClass("todo");
            div.text(todo);

            div.click(function() {
                if (confirm("Do you want to delete this TO DO?")) {
                    todos.splice(index, 1);
                    saveTodos();
                    displayTodos();
                }
            });

            ftList.append(div);
        });
    }

    newButton.click(function() {
        const task = prompt("Enter a new TO DO:");

        if (task !== null && task.trim() !== "") {
            todos.unshift(task.trim());
            saveTodos();
            displayTodos();
        }
    });

    loadTodos();
    displayTodos();

});
