let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
function save() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}
function updateCount() {
  const todo = tasks.filter((t) => !t.completed).length;
  const done = tasks.filter((t) => t.completed).length;
  document.getElementById("todoTitle").textContent = `Tasks to do - ${todo}`;
  document.getElementById("doneTitle").textContent = `Done - ${done}`;
}
function render() {
  const todoList = document.getElementById("todoList");
  const doneList = document.getElementById("doneList");
  todoList.innerHTML = "";
  doneList.innerHTML = "";
  tasks.forEach((task, index) => {
    const el = document.createElement("div");
    if (!task.completed) {
      el.className = "flex items-center justify-between px-6 py-5 rounded-2xl border border-violet-900 bg-black";
      el.innerHTML = `
        <span class="text-violet-300">${task.text}</span>
        <div class="flex gap-4 text-violet-400">
          <button onclick="toggle(${index})" class="hover:text-emerald-400 transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
          </button>
          <button onclick="removeTask(${index})" class="hover:text-red-500 transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
          </button>
        </div>
      `;
      todoList.appendChild(el);
    } else {
      el.className = "flex items-center justify-between bg-zinc-900/50 border border-violet-900 px-6 py-5 rounded-2xl group";
      el.innerHTML = `
        <span class="text-emerald-400 line-through opacity-70">${task.text}</span>
        <div class="flex gap-4">
           <button onclick="removeTask(${index})" class="text-red-800 hover:text-red-500">
             <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
           </button>
        </div>
      `;
      doneList.appendChild(el);
    }
  });
  updateCount();
}
function addTask() {
  const input = document.getElementById("taskInput");
  const text = input.value.trim();
  if (!text) return;
  tasks.push({ text, completed: false });
  input.value = "";
  save();
  render();
}
function toggle(index) {
  tasks[index].completed = !tasks[index].completed;
  save();
  render();
}
function removeTask(index) {
  tasks.splice(index, 1);
  save();
  render();
}
document.getElementById("taskInput").addEventListener("keypress", (e) => {
  if (e.key === "Enter") addTask();
});
render();