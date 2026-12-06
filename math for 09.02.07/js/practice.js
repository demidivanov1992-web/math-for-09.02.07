// ============================================================================
// Practice Engine — Math Course ISIP 09.02.07
// ============================================================================

const practiceEngine = {
  currentTopic: null,
  currentLevel: null,
  tasks: [],
  score: 0,
  attempted: 0,

  init(topic, level) {
    this.currentTopic = topic;
    this.currentLevel = level;
    this.score = 0;
    this.attempted = 0;
    this.loadTasks();
    this.render();
  },

  loadTasks() {
    const all = window[`TASKS_${this.currentTopic.toUpperCase()}`] || [];
    if (this.currentLevel === 'all') {
      this.tasks = [...all];
    } else {
      const lvl = parseInt(this.currentLevel, 10);
      this.tasks = all.filter(t => t.level === lvl);
    }
    this.shuffle(this.tasks);
  },

  shuffle(array) {
    for (let i = array.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [array[i], array[j]] = [array[j], array[i]];
    }
  },

  render() {
    const container = document.getElementById('practice-tasks');
    const stats = document.getElementById('practice-stats');
    const topicTitle = document.getElementById('practice-topic-title');

    if (!container) return;

    if (this.tasks.length === 0) {
      container.innerHTML = `
        <div class="empty-state">
          <h3>Задач не найдено</h3>
          <p>Попробуйте другой уровень сложности или тему.</p>
          <button class="btn-reset" onclick="location.reload()">Начать заново</button>
        </div>`;
      return;
    }

    topicTitle.textContent = `Тема: ${this.currentTopic} · Уровень: ${this.currentLevel === 'all' ? 'все' : this.currentLevel}`;

    const html = this.tasks.map((t, idx) => `
      <div class="task-card" id="card-${t.id}">
        <div class="task-header">
          <span class="task-topic">${t.subtopic || this.currentTopic}</span>
          <span class="level-badge level-${t.level}">Уровень ${t.level}</span>
        </div>
        <div class="task-text">${t.text}</div>
        ${t.math ? `<div class="task-math">${t.math}</div>` : ''}
        <div class="task-answer-area">
          ${this.renderInput(t)}
          <button class="btn-check" onclick="practiceEngine.check('${t.id}', this)">Проверить</button>
        </div>
        <div class="feedback" id="fb-${t.id}"></div>
        <button class="btn-show-solution" onclick="practiceEngine.toggleSolution('${t.id}')">Показать решение</button>
        <div class="solution" id="sol-${t.id}">
          <h4>Решение:</h4>
          <div class="task-math">${t.solution}</div>
        </div>
      </div>
    `).join('');

    container.innerHTML = html;
    this.updateStats();
  },

  renderInput(t) {
    if (t.type === 'choice') {
      return t.choices.map((c, i) => `
        <label style="display:inline-block; margin-right:0.75rem; cursor:pointer;">
          <input type="radio" name="ans-${t.id}" value="${c}" style="margin-right:0.3rem;"> ${c}
        </label>
      `).join('');
    }
    return `<input type="text" id="ans-${t.id}" class="task-input" placeholder="ответ">`;
  },

  check(taskId, btn) {
    const task = this.tasks.find(t => t.id === taskId);
    if (!task || this.isChecked(taskId)) return;

    let userAnswer = '';
    if (task.type === 'choice') {
      const selected = document.querySelector(`input[name="ans-${taskId}"]:checked`);
      userAnswer = selected ? selected.value : '';
    } else {
      userAnswer = document.getElementById(`ans-${taskId}`).value.trim();
    }

    const card = document.getElementById(`card-${taskId}`);
    const fb = document.getElementById(`fb-${taskId}`);
    const input = document.getElementById(`ans-${taskId}`);

    this.markChecked(taskId);
    this.attempted++;

    const isCorrect = this.normalize(userAnswer) === this.normalize(task.answer);

    if (isCorrect) {
      this.score++;
      fb.textContent = 'Правильно! ✓';
      fb.className = 'feedback correct';
      card.style.borderColor = '#86efac';
      if (input) input.style.borderColor = '#86efac';
      btn.disabled = true;
      btn.style.background = '#16a34a';
    } else {
      fb.textContent = `Неверно. Правильный ответ: ${task.answer}`;
      fb.className = 'feedback wrong';
      card.style.borderColor = '#fca5a5';
      if (input) input.style.borderColor = '#fca5a5';
    }

    this.updateStats();
  },

  isChecked(taskId) {
    return document.getElementById(`card-${taskId}`).dataset.checked === 'true';
  },

  markChecked(taskId) {
    document.getElementById(`card-${taskId}`).dataset.checked = 'true';
  },

  normalize(s) {
    return String(s).trim().replace(/\s+/g, '').toLowerCase();
  },

  toggleSolution(taskId) {
    const sol = document.getElementById(`sol-${taskId}`);
    const btn = document.querySelector(`button[onclick="practiceEngine.toggleSolution('${taskId}')"]`);
    if (sol.classList.contains('show')) {
      sol.classList.remove('show');
      btn.textContent = 'Показать решение';
    } else {
      sol.classList.add('show');
      btn.textContent = 'Скрыть решение';
    }
  },

  updateStats() {
    const el = document.getElementById('practice-correct');
    const total = document.getElementById('practice-total');
    if (el) el.textContent = this.score;
    if (total) total.textContent = this.attempted;
  },

  reset() {
    this.score = 0;
    this.attempted = 0;
    this.tasks.forEach(t => {
      document.getElementById(`card-${t.id}`).dataset.checked = 'false';
    });
    this.render();
    this.updateStats();
  }
};

// Глобальная точка входа для HTML
window.practiceEngine = practiceEngine;