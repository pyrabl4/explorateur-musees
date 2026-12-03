// Project #1 — the display: it reads and writes the page. Checked in the browser, not by the tests.
// The two import lines are already written: they bring the data and the functions of logic.js
// (modules are explained in week 10). Open the page with Live Preview, never with a double click.
import { MUSEUMS } from './data/musees-bretagne.js';
import { museumLabel, searchMuseums, findMuseum, resultSummary } from './logic.js';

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

function showMuseums(museums) {
  list.replaceChildren();
  detail.replaceChildren();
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
    button.addEventListener('click', () => showDetail(museum.Identifiant));
    item.append(button);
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
  showMuseums(searchMuseums(MUSEUMS, searchInput.value));
}

// T2 : le bouton qui efface la recherche
const clearButton = document.querySelector('#effacer');
// Au clic : on vide le champ et on affiche tout
clearButton.addEventListener('click', () => {
  // Le champ redevient vide
  searchInput.value = '';
  // La liste complete, comme au chargement
  showMuseums(MUSEUMS);
});

form.addEventListener('submit', (event) => {
  event.preventDefault();
  updateSearch();
});
searchInput.addEventListener('input', updateSearch);

showMuseums(MUSEUMS);
