const facts = [
  "Я п'ю каву тільки з молоком",
  "Люблю подорожувати",
  "Полюбляю кататися на велосипеді",
  "Прочитала усі книни Сари Джіо",
  "Вмію грати на піаніно",
  "Захоплююся фотографією та мистецтвом",
  "Люблю слухати музику",
  "Мрію відвідати Корею",
  "Обожнюю тварин, особливо котів",
  "Захоплююся кулінарією",
  "Люблю малювати",
  "Обожнюю вечірні прогулянки на свіжому повітрі",
  "Мрію навчитися грати на гітарі",
  "Люблю дивитися фільми та серіали різних жанрів",
  "Захоплююся спостереженням за зірками",
  "Обожнюю відвідувати музеї та виставки мистецтва",
  "Займаюся акторською майстерністю",
];

const factBtn = document.getElementById('factBtn');
const factText = document.getElementById('factText');

factBtn.addEventListener('click', function() {
  const randomIndex = Math.floor(Math.random() * facts.length);
  factText.textContent = facts[randomIndex];
});


const themeBtn = document.getElementById('themeBtn');

themeBtn.addEventListener('click', function() {
  document.body.classList.toggle('dark-mode');
});


const visitCountElement = document.getElementById('visitCount');

let visits = localStorage.getItem('pageVisits');

if (visits === null) {
  visits = 1;
} else {
  visits = Number(visits) + 1;
}

localStorage.setItem('pageVisits', visits);

visitCountElement.textContent = visits;