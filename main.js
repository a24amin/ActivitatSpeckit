// FocusFlow - Main JS file
document.addEventListener('DOMContentLoaded', () => {
  const habitInput = document.getElementById('habitInput');
  const addHabitBtn = document.getElementById('addHabitBtn');
  const habitList = document.getElementById('habitList');
  const totalHabitsEl = document.getElementById('totalHabits');
  const completedHabitsEl = document.getElementById('completedHabits');

  let habits = JSON.parse(localStorage.getItem('focusflow_habits')) || [];

  function saveHabits() {
    localStorage.setItem('focusflow_habits', JSON.stringify(habits));
    updateStats();
  }

  function updateStats() {
    totalHabitsEl.textContent = habits.length;
    completedHabitsEl.textContent = habits.filter(h => h.completed).length;
    
    // Add pulsing effect to completed if changed
    completedHabitsEl.classList.remove('pulse');
    void completedHabitsEl.offsetWidth; // trigger reflow
    completedHabitsEl.classList.add('pulse');
  }

  function createHabitElement(habit) {
    const li = document.createElement('li');
    li.className = `habit-item ${habit.completed ? 'completed' : ''}`;
    li.dataset.id = habit.id;

    li.innerHTML = `
      <div class="habit-content">
        <div class="checkbox ${habit.completed ? 'checked' : ''}" data-id="${habit.id}">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
        </div>
        <span class="habit-text">${habit.text}</span>
      </div>
      <button class="delete-btn" aria-label="Eliminar hàbit" data-id="${habit.id}">
        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18"></path><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"></path><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"></path></svg>
      </button>
    `;

    // Toggle compilation event
    li.querySelector('.checkbox').addEventListener('click', (e) => {
      e.stopPropagation();
      toggleHabit(habit.id);
    });

    // Delete event
    li.querySelector('.delete-btn').addEventListener('click', (e) => {
      e.stopPropagation();
      deleteHabit(habit.id, li);
    });

    return li;
  }

  function renderHabits() {
    habitList.innerHTML = '';
    habits.forEach(habit => {
      habitList.appendChild(createHabitElement(habit));
    });
    updateStats();
  }

  function addHabit(text) {
    if (!text.trim()) return;
    
    const newHabit = {
      id: Date.now().toString(),
      text: text.trim(),
      completed: false,
      createdAt: new Date().toISOString()
    };
    
    habits.unshift(newHabit);
    saveHabits();
    
    const el = createHabitElement(newHabit);
    habitList.prepend(el);
    
    habitInput.value = '';
    habitInput.focus();
  }

  function toggleHabit(id) {
    const habitIndex = habits.findIndex(h => h.id === id);
    if (habitIndex > -1) {
      habits[habitIndex].completed = !habits[habitIndex].completed;
      saveHabits();
      
      const item = document.querySelector(`.habit-item[data-id="${id}"]`);
      if (item) {
        item.classList.toggle('completed');
        item.querySelector('.checkbox').classList.toggle('checked');
      }
    }
  }

  function deleteHabit(id, element) {
    habits = habits.filter(h => h.id !== id);
    saveHabits();
    
    element.style.transform = 'scale(0.9) translateX(-20px)';
    element.style.opacity = '0';
    setTimeout(() => {
      element.remove();
    }, 300);
  }

  // Event Listeners
  addHabitBtn.addEventListener('click', () => {
    addHabit(habitInput.value);
  });

  habitInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
      addHabit(habitInput.value);
    }
  });

  // Initial render
  renderHabits();
});
