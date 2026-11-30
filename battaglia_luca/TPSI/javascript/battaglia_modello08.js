const todoInput = document.getElementById('todo-input');
const prioritySelect = document.getElementById('priority-select');
const addBtn = document.getElementById('add-btn');
const todoList = document.getElementById('todo-list');

// Icone SVG disegnate identiche alla foto
const icons = {
    Alta: `<svg viewBox="0 0 24 24" width="22" height="22" stroke="#e53935" stroke-width="2.2" fill="none">
             <line x1="12" y1="19" x2="12" y2="5"></line>
             <polyline points="6 11 12 5 18 11"></polyline>
           </svg>`,
    Media: `<svg viewBox="0 0 24 24" width="22" height="22" stroke="#fbc02d" stroke-width="2.2" fill="none">
              <line x1="5" y1="12" x2="19" y2="12"></line>
              <polyline points="13 6 19 12 13 18"></polyline>
            </svg>`,
    Bassa: `<svg viewBox="0 0 24 24" width="22" height="22" stroke="#43a047" stroke-width="2.2" fill="none">
              <line x1="12" y1="5" x2="12" y2="19"></line>
              <polyline points="6 13 12 19 18 13"></polyline>
            </svg>`,
    check: `<svg viewBox="0 0 24 24" width="22" height="22" stroke="#757575" stroke-width="2" fill="none">
              <polyline points="4 13 8 17 17 7"></polyline>
              <polyline points="9 17 12 19 21 9"></polyline>
            </svg>`,
    trash: `<svg viewBox="0 0 24 24" width="20" height="20" stroke="#757575" stroke-width="1.8" fill="none">
              <line x1="6" y1="6" x2="18" y2="6"></line>
              <rect x="9" y="3" width="6" height="3"></rect>
              <rect x="7" y="8" width="10" height="12"></rect>
            </svg>`
};

function addTodo() {
    const text = todoInput.value.trim();
    const priority = prioritySelect.value;

    // Controllo validazione (Punto 1)
    if (text === "" || priority === "") {
        alert("Inserisci il testo dell'attività prima di aggiungerla!");
        return;
    }

    const li = document.createElement('li');
    li.className = 'todo-item';

    // Testo dell'attività
    const textSpan = document.createElement('span');
    textSpan.className = 'todo-text';
    textSpan.textContent = text;

    // Contenitore icone
    const actionsDiv = document.createElement('div');
    actionsDiv.className = 'actions';

    // 1. Icona Priorità
    const prioritySpan = document.createElement('span');
    prioritySpan.className = 'icon-box';
    prioritySpan.innerHTML = icons[priority];

    // 2. Pulsante Spunta (Completa/Attivo)
    const checkBtn = document.createElement('button');
    checkBtn.type = 'button';
    checkBtn.className = 'action-btn icon-box';
    checkBtn.innerHTML = icons.check;
    checkBtn.addEventListener('click', function () {
        textSpan.classList.toggle('completed');
    });

    // 3. Pulsante Cestino (Rimuovi)
    const deleteBtn = document.createElement('button');
    deleteBtn.type = 'button';
    deleteBtn.className = 'action-btn icon-box';
    deleteBtn.innerHTML = icons.trash;
    deleteBtn.addEventListener('click', function () {
        li.remove();
    });

    actionsDiv.appendChild(prioritySpan);
    actionsDiv.appendChild(checkBtn);
    actionsDiv.appendChild(deleteBtn);

    li.appendChild(textSpan);
    li.appendChild(actionsDiv);
    todoList.appendChild(li);

    // Svuota l'input dopo l'inserimento
    todoInput.value = "";
    todoInput.focus();
}

// Click su "+"
addBtn.addEventListener('click', addTodo);

// Invio da tastiera
todoInput.addEventListener('keydown', function (event) {
    if (event.key === 'Enter') {
        addTodo();
    }
});
