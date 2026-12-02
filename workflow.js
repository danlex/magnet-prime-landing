const workflow = document.querySelector('.workflow');
const steps = [...workflow.querySelectorAll('.workflow-node')];
const stagePanels = steps.map((step) => document.getElementById(step.getAttribute('aria-controls')));
const playback = workflow.querySelector('.workflow-play');
const position = workflow.querySelector('.workflow-position');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const stepDuration = 3400;
let activeStep = 0;
let timeout;

function showStep(index) {
  steps[activeStep].removeAttribute('aria-current');
  stagePanels[activeStep].hidden = true;
  activeStep = index;
  steps[index].setAttribute('aria-current', 'step');
  stagePanels[index].hidden = false;
  position.textContent = `${index + 1} / ${steps.length}`;
}

function pause() {
  clearTimeout(timeout);
  delete workflow.dataset.playing;
  const isLastStep = activeStep === steps.length - 1;
  playback.textContent = isLastStep ? 'Reia' : 'Redă';
  playback.setAttribute('aria-label', isLastStep ? 'Reia animația de la început' : 'Redă animația');
}

function queueNextStep() {
  timeout = setTimeout(() => {
    if (activeStep === steps.length - 1) {
      pause();
      return;
    }
    showStep(activeStep + 1);
    queueNextStep();
  }, stepDuration);
}

function play() {
  if (activeStep === steps.length - 1) showStep(0);
  workflow.dataset.playing = '';
  playback.textContent = 'Pauză';
  playback.setAttribute('aria-label', 'Pune animația pe pauză');
  queueNextStep();
}

steps.forEach((step, index) => {
  step.disabled = false;
  step.addEventListener('click', () => {
    showStep(index);
    pause();
  });
});
workflow.querySelector('.workflow-map').addEventListener('focusin', pause);
playback.addEventListener('click', () => {
  if ('playing' in workflow.dataset) pause();
  else play();
});
reducedMotion.addEventListener('change', () => {
  if (reducedMotion.matches) pause();
});
workflow.querySelector('.workflow-controls').hidden = false;

if (!reducedMotion.matches) {
  const observer = new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting) return;
    observer.disconnect();
    if (!reducedMotion.matches && !workflow.contains(document.activeElement) && !('playing' in workflow.dataset)) play();
  }, { threshold: 0.2 });
  observer.observe(workflow);
}
