// Sélecteurs
const taskList = document.getElementById("taskList");
const addBtn = document.getElementById("addBtn");
const taskInput = document.getElementById("taskInput");
const themeToggle = document.getElementById("themeToggle");

// Tâches initiales
const initialTasks = [
  "Arroser les plantes",
  "Terminer l'activité 7 du module Approche agile",
  "Appeler le technicien qui répare mon ancien tél",
  "Acheter du riz et du lait",
  "Terminer les TD de POO",
  "Lire un chapitre du livre",
  "Faire du sport",
  "Envoyer le rapport au manager",
  "Préparer le dîner",
  "Réviser le cours de SQL"
];

// Fonction pour créer une tâche
function createTask(text, completed = false) {
  const li = document.createElement("li");
  li.textContent = text;
  li.className = completed ? "completed" : "active";

  // Bouton Done/Undo
  const toggleBtn = document.createElement("button");
  toggleBtn.textContent = completed ? "Undo" : "Done";
  toggleBtn.className = "undo";
  toggleBtn.onclick = () => {
    li.classList.toggle("completed");
    li.classList.toggle("active");
    toggleBtn.textContent = li.classList.contains("completed") ? "Undo" : "Done";
  };

  // Bouton Supprimer
  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "X";
  deleteBtn.className = "delete";
  deleteBtn.onclick = () => li.remove();

  // Ajouter les boutons
  li.appendChild(toggleBtn);
  li.appendChild(deleteBtn);

  taskList.appendChild(li);
}

// Charger les tâches initiales
initialTasks.forEach(task => createTask(task));

// Ajouter une nouvelle tâche
addBtn.addEventListener("click", () => {
  const text = taskInput.value.trim();
  if (text) {
    createTask(text);
    taskInput.value = "";
  }
});

// Basculer thème clair/sombre
themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");
});
