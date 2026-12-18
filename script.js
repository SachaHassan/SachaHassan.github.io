const category = document.querySelector('#category');
const technology = document.querySelector('#technology');
const cards = [...document.querySelectorAll('.card')];
const count = document.querySelector('#result-count');
const empty = document.querySelector('#empty-state');

function filterProjects() {
  let visible = 0;
  for (const card of cards) {
    const matchesCategory = !category.value || card.dataset.category === category.value;
    const matchesTechnology = !technology.value || card.dataset.tech.split(' ').includes(technology.value);
    card.hidden = !(matchesCategory && matchesTechnology);
    if (!card.hidden) visible++;
  }
  count.textContent = `${visible} ${visible === 1 ? 'project card' : 'project cards'}`;
  empty.hidden = visible !== 0;
}

category.addEventListener('change', filterProjects);
technology.addEventListener('change', filterProjects);
filterProjects();
