
/*function Config() {
    fetch("config.json")
    .then(response =>response.json())
    .then(data =>{
        console.log(data)
        document.body.style.backgroundColor = data.backgroundColor;
    });
}
Config();*/
 
function addTask(listId, inputId) {
    const input = document.getElementById(inputId);
    const text = input.value.trim();

    if (text === "") return;

    const ul = document.getElementById(listId);
    const li = document.createElement("li");

    li.className = "tasks";
    li.textContent = text;

    ul.appendChild(li);
    input.value = "";
}



