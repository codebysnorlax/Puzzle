/**
 * ResultView — Game completion summary modal
 */
export class ResultView {
  constructor(container, { onPlayAgain, onChooseImage }) {
    this.container = container;
    this.onPlayAgain = onPlayAgain;
    this.onChooseImage = onChooseImage;

    this.render();
  }

  render() {
    this.element = document.createElement('div');
    this.element.className = 'modal-overlay';

    this.element.innerHTML = `
      <div class="modal-content result-modal-card">
        <div class="result-modal-banner">
          <div class="result-modal-emoji" aria-hidden="true">🎉</div>
          <h2 class="result-modal-title">Puzzle Solved!</h2>
          <p class="result-modal-subtitle">Great job completing the puzzle!</p>
        </div>

        <div class="result-stats-grid">
          <div class="result-stat">
            <div class="result-stat-label">TIME</div>
            <div id="result-time" class="result-stat-value">00:00</div>
          </div>
          <div class="result-stat">
            <div class="result-stat-label">MOVES</div>
            <div id="result-moves" class="result-stat-value">0</div>
          </div>
          <div class="result-stat">
            <div class="result-stat-label">DISTANCE</div>
            <div id="result-dist" class="result-stat-value">0 px</div>
          </div>
        </div>

        <div class="result-actions">
          <button class="btn btn-outline" id="btn-result-home" type="button">Choose Image</button>
          <button class="btn btn-accent" id="btn-result-again" type="button">Play Again</button>
        </div>
      </div>
    `;

    this.container.appendChild(this.element);
    this.bindEvents();
  }

  bindEvents() {
    this.element.querySelector('#btn-result-home').addEventListener('click', () => {
      this.hide();
      if (this.onChooseImage) this.onChooseImage();
    });

    this.element.querySelector('#btn-result-again').addEventListener('click', () => {
      this.hide();
      if (this.onPlayAgain) this.onPlayAgain();
    });
  }

  showStats({ timeStr, moves, distanceStr }) {
    this.element.querySelector('#result-time').textContent = timeStr || '00:00';
    this.element.querySelector('#result-moves').textContent = moves || 0;
    this.element.querySelector('#result-dist').textContent = distanceStr || '0 px';
    this.element.classList.add('active');
  }

  hide() {
    this.element.classList.remove('active');
  }
}
