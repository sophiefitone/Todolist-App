// Récupération des références aux éléments HTML
const taskInput = document.getElementById('taskInput');
const addTaskBtn = document.getElementById('addTaskBtn');
const taskList = document.getElementById('taskList');

// Fonction pour sauvegarder les tâches dans le stockage local
function saveTasks() {
    const tasks = [];
    // Parcourt tous les éléments de tâche dans la liste
    document.querySelectorAll('#taskList .task-item').forEach(item => {
        // Ajoute le texte et l'état de complétion de chaque tâche au tableau
        tasks.push({
            text: item.querySelector('.task-text').textContent,
            completed: item.classList.contains('completed')
        });
    });
    // Sauvegarde le tableau de tâches (convertit en chaîne JSON) dans localStorage
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

// Fonction pour charger les tâches depuis le stockage local
function loadTasks() {
    // Tente de récupérer les tâches depuis localStorage. Si aucune tâche n'est trouvée, utilise un tableau vide.
    const tasks = JSON.parse(localStorage.getItem('tasks')) || [];
    // Pour chaque tâche récupérée, l'ajoute au DOM
    tasks.forEach(task => addTaskToDOM(task.text, task.completed));
}

// Fonction pour ajouter une tâche au DOM
function addTaskToDOM(taskText, isCompleted = false) {
    // Vérifie si le texte de la tâche est vide ou ne contient que des espaces
    if (taskText.trim() === '') {
        return; // N'ajoute pas de tâche vide
    }

    // Crée l'élément li pour la tâche
    const listItem = document.createElement('li');
    listItem.classList.add('task-item'); // Classe de base pour le style
    if (isCompleted) {
        listItem.classList.add('completed'); // Ajoute la classe 'completed' si la tâche est déjà terminée
    }

    // Crée le span pour le texte de la tâche
    const taskTextSpan = document.createElement('span');
    taskTextSpan.classList.add('task-text');
    taskTextSpan.textContent = taskText;

    // Crée le div pour les boutons d'action
    const actionsDiv = document.createElement('div');
    actionsDiv.classList.add('task-actions');

    // Crée le bouton "Compléter" (coche)
    const completeBtn = document.createElement('button');
    completeBtn.classList.add('action-btn', 'complete-btn');
    // Icône SVG pour la coche
    completeBtn.innerHTML = `
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
            <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd" />
        </svg>
    `;
    // Ajoute un écouteur d'événements pour marquer/démarquer la tâche
    completeBtn.addEventListener('click', () => {
        listItem.classList.toggle('completed'); // Bascule la classe 'completed'
        saveTasks(); // Sauvegarde l'état mis à jour
    });

    // Crée le bouton "Supprimer" (corbeille)
    const deleteBtn = document.createElement('button');
    deleteBtn.classList.add('action-btn', 'delete-btn');
    // Icône SVG pour la corbeille
    deleteBtn.innerHTML = `
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
            <path fill-rule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 011-1h4a1 1 0 110 2H8a1 1 0 01-1-1zm1 3a1 1 0 100 2h4a1 1 0 100-2H8z" clip-rule="evenodd" />
        </svg>
    `;
    // Ajoute un écouteur d'événements pour supprimer la tâche
    deleteBtn.addEventListener('click', () => {
        listItem.remove(); // Supprime l'élément li du DOM
        saveTasks(); // Sauvegarde l'état mis à jour
    });

    // Ajoute les boutons au div des actions
    actionsDiv.appendChild(completeBtn);
    actionsDiv.appendChild(deleteBtn);

    // Ajoute le texte et les actions à l'élément de liste
    listItem.appendChild(taskTextSpan);
    listItem.appendChild(actionsDiv);
    // Ajoute l'élément de liste à la liste des tâches
    taskList.appendChild(listItem);

    taskInput.value = ''; // Vide le champ de saisie après l'ajout
    saveTasks(); // Sauvegarde les tâches après l'ajout
}

// Écouteur d'événements pour le bouton "Ajouter"
addTaskBtn.addEventListener('click', () => {
    addTaskToDOM(taskInput.value);
});

// Écouteur d'événements pour la touche "Entrée" dans le champ de saisie
taskInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        addTaskToDOM(taskInput.value);
    }
});

// Charge les tâches lorsque la page est entièrement chargée
window.onload = loadTasks;