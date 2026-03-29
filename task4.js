// 1. Пошук елементів за ID
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const taskInput = document.getElementById("taskInput");

// 2. Додавання нового завдання
addBtn.addEventListener("click", function() {
    const text = taskInput.value.trim(); // Отримуємо текст (лекція стор. 26)

    if (text !== "") {
        // Створюємо елемент  
        const newLi = document.createElement("li");
        newLi.textContent = text;

        // Додаємо до списку
        taskList.appendChild(newLi);

        // 4. Очищуємо input після додавання
        taskInput.value = "";
    }
});

// 3. Видалення через Делегування подій
// Використовуємо один обробник для спільного батька
taskList.addEventListener("click", function(event) {
    // Використовуємо event.target для визначення елемента
    const target = event.target;

    // Перевіряємо, чи клік був саме по <li>
    if (target.tagName === "LI") {
        // Видаляємо елемент
        target.remove();
        
    }
});

console.log(target.textContent);