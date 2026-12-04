// Project #1 — the display: it reads and writes the page. Checked in the browser, not by the tests.
// The two import lines are already written: they bring the data and the functions of logic.js
// (modules are explained in week 10). Open the page with Live Preview, never with a double click.
import { MUSEUMS } from './data/musees-bretagne.js';
import { museumLabel, searchMuseums, findMuseum, resultSummary, toggleFavorite, favoritesLabel, sortByName, countByDepartment } from './logic.js';

// US-1 — la liste (live coding du jeudi) :
// TODO 1 : sélectionnez le résumé (#resume) et la liste (#liste).
// TODO 2 : dans le résumé, écrivez « 34 musées » avec MUSEUMS.length et textContent.
// TODO 3 : pour chaque musée (for...of), créez un <li>, mettez-y museumLabel(museum)
//          avec textContent, puis ajoutez-le à la liste (append).


const summary = document.querySelector('#resume');
const list = document.querySelector('#liste');
const form = document.querySelector('#recherche');
const searchInput = document.querySelector('#champ-recherche');
const detail = document.querySelector('#detail');
const departmentSelect = document.querySelector('#departement');
const sortButton = document.querySelector('#tri');
const favoritesSummary = document.querySelector('#favoris');
const departmentSummary = document.querySelector('#comptage');
let chosenButton = null;
let favorites = [];
let sortOrder = '';

const counts = countByDepartment(MUSEUMS);
const departments = Object.keys(counts).sort((a, b) => a.localeCompare(b, 'fr'));
for (const department of departments) {
  const option = document.createElement('option');
  option.value = department;
  option.textContent = department;
  departmentSelect.append(option);
}
departmentSummary.textContent = departments.map((department) => `${department} : ${counts[department]}`).join(' · ');
favoritesSummary.textContent = favoritesLabel(favorites.length);

function choose(button) {
  if (chosenButton !== null) {
    chosenButton.classList.remove('choisi');
  }
  chosenButton = button;
  button.classList.add('choisi');
}

function showMuseums(museums) {
  list.replaceChildren();
  detail.replaceChildren();
  chosenButton = null;
  // T1 : le compteur, le nombre affiche sur le total
  summary.textContent = resultSummary(museums.length, MUSEUMS.length);

  if (museums.length === 0) {
    return;
  }

  for (const museum of museums) {
    const item = document.createElement('li');
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = museumLabel(museum);
    button.addEventListener('click', () => {
      showDetail(museum.Identifiant);
      choose(button);
    });

    const favoriteButton = document.createElement('button');
    favoriteButton.type = 'button';
    favoriteButton.classList.add('favori');
    favoriteButton.textContent = favorites.includes(museum.Identifiant) ? 'Retirer des favoris' : 'Ajouter aux favoris';
    favoriteButton.addEventListener('click', () => {
      favorites = toggleFavorite(favorites, museum.Identifiant);
      favoriteButton.textContent = favorites.includes(museum.Identifiant) ? 'Retirer des favoris' : 'Ajouter aux favoris';
      favoritesSummary.textContent = favoritesLabel(favorites.length);
    });
    item.append(button, favoriteButton);
    list.append(item);
  }
}

function showDetail(id) {
  const museum = findMuseum(MUSEUMS, id);
  detail.replaceChildren();
  if (!museum) return;

  const title = document.createElement('h2');
  title.textContent = museum.Nom_officiel;
  detail.append(title);

  const information = [
    ['Ville', museum.Ville],
    ['Département', museum.Departement],
    ['Adresse', museum.Adresse],
    ['Téléphone', museum.Telephone],
    ['Domaine thématique', museum.Domaine_thematique],
  ];

  for (const [label, value] of information) {
    const paragraph = document.createElement('p');
    paragraph.textContent = `${label} : ${value || 'Non renseigné'}`;
    detail.append(paragraph);
  }
}

function updateSearch() {
  let museums = searchMuseums(MUSEUMS, searchInput.value);
  if (departmentSelect.value !== '') {
    museums = museums.filter((museum) => museum.Departement === departmentSelect.value);
  }
  if (sortOrder !== '') {
    museums = sortByName(museums, sortOrder);
  }
  showMuseums(museums);
}

// T2 : le bouton qui efface la recherche
const clearButton = document.querySelector('#effacer');
// Au clic : on vide le champ et on affiche tout
clearButton.addEventListener('click', () => {
  // Le champ redevient vide
  searchInput.value = '';
  // La liste complete, comme au chargement
  updateSearch();
});

form.addEventListener('submit', (event) => {
  event.preventDefault();
  updateSearch();
});
searchInput.addEventListener('input', updateSearch);

departmentSelect.addEventListener('change', updateSearch);
sortButton.addEventListener('click', () => {
  sortOrder = sortOrder === 'asc' ? 'desc' : 'asc';
  sortButton.textContent = sortOrder === 'asc' ? 'Trier de Z à A' : 'Trier de A à Z';
  updateSearch();
});

updateSearch();
