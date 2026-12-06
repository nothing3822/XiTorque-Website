(() => {
  'use strict';

  const dialog = document.getElementById('projectDemo');
  if (!dialog || typeof dialog.showModal !== 'function') return;

  const title = document.getElementById('projectDemoTitle');
  const stage = dialog.querySelector('[data-demo-stage]');
  const progress = dialog.querySelector('progress');
  const time = dialog.querySelector('[data-demo-time]');
  const previous = dialog.querySelector('[data-demo-prev]');
  const next = dialog.querySelector('[data-demo-next]');
  const toggle = dialog.querySelector('[data-demo-toggle]');
  const stepLength = 10000;

  let steps = [];
  let duration = 0;
  let elapsed = 0;
  let startedAt = 0;
  let activeIndex = -1;
  let timer = 0;

  function stop() {
    window.clearInterval(timer);
    timer = 0;
  }

  function render() {
    const index = Math.min(steps.length - 1, Math.floor(elapsed / stepLength));
    if (index !== activeIndex) {
      stage.replaceChildren(steps[index].cloneNode(true));
      activeIndex = index;
    }
    const seconds = Math.floor(elapsed / 1000);
    progress.value = elapsed / 1000;
    time.textContent = `${seconds} / ${duration / 1000} sec`;
    previous.disabled = index === 0;
    next.disabled = index === steps.length - 1;
    toggle.textContent = timer ? 'Pause' : elapsed === duration ? 'Replay' : 'Play';
  }

  function tick() {
    elapsed = Math.min(performance.now() - startedAt, duration);
    if (elapsed === duration) stop();
    render();
  }

  function play() {
    startedAt = performance.now() - elapsed;
    timer = window.setInterval(tick, 100);
    render();
  }

  function move(offset) {
    elapsed = (activeIndex + offset) * stepLength;
    if (timer) startedAt = performance.now() - elapsed;
    render();
  }

  previous.addEventListener('click', () => move(-1));
  next.addEventListener('click', () => move(1));
  toggle.addEventListener('click', () => {
    if (timer) {
      tick();
      stop();
      render();
      return;
    }
    if (elapsed === duration) elapsed = 0;
    play();
  });
  dialog.addEventListener('close', stop);

  for (const button of document.querySelectorAll('[data-project-demo]')) {
    const template = document.getElementById(button.dataset.projectDemo);
    button.hidden = false;
    button.addEventListener('click', () => {
      stop();
      steps = Array.from(template.content.children);
      duration = steps.length * stepLength;
      progress.max = duration / 1000;
      elapsed = 0;
      activeIndex = -1;
      title.textContent = button.dataset.demoTitle;
      render();
      dialog.showModal();
      play();
    });
  }
})();
