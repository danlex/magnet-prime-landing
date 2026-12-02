const tabList = document.querySelector('.sample-tabs');
const tabs = Array.from(tabList.querySelectorAll('button'));
const panels = tabs.map((tab) => document.getElementById(tab.getAttribute('aria-controls')));

function activateTab(index, moveFocus = false) {
  tabs.forEach((tab, tabIndex) => {
    const isActive = index === tabIndex;
    tab.setAttribute('aria-selected', String(isActive));
    tab.tabIndex = isActive ? 0 : -1;
    panels[tabIndex].hidden = !isActive;
  });

  if (moveFocus) tabs[index].focus();
}

tabList.setAttribute('role', 'tablist');
tabs.forEach((tab, index) => {
  tab.setAttribute('role', 'tab');
  panels[index].setAttribute('role', 'tabpanel');
  panels[index].setAttribute('aria-labelledby', tab.id);
  panels[index].tabIndex = 0;
  tab.addEventListener('click', () => activateTab(index));
});

tabList.addEventListener('keydown', (event) => {
  const index = tabs.indexOf(event.target);
  if (index === -1) return;

  const destinations = {
    ArrowLeft: (index + tabs.length - 1) % tabs.length,
    ArrowRight: (index + 1) % tabs.length,
    Home: 0,
    End: tabs.length - 1,
  };
  if (!Object.hasOwn(destinations, event.key)) return;

  event.preventDefault();
  activateTab(destinations[event.key], true);
});

activateTab(0);
tabList.hidden = false;
