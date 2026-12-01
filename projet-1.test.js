import { test } from 'node:test';
import assert from 'node:assert/strict';
import { museumLabel, searchMuseums, findMuseum, countByDepartment } from './logic.js';
import { MUSEUMS } from './data/musees-bretagne.js';

const museums = [
  { Identifiant: '1', Nom_officiel: 'musée de Dinan', Ville: 'Dinan', Departement: 'Côtes-d\'Armor' },
  { Identifiant: '2', Nom_officiel: 'musée des Beaux-Arts', Ville: 'Rennes', Departement: 'Ille-et-Vilaine' },
  { Identifiant: '3', Nom_officiel: 'musée de Bretagne', Ville: 'Rennes', Departement: 'Ille-et-Vilaine' },
];

test('US-1 : format du libellé et nombre de musées', () => {
  assert.equal(museumLabel(museums[0]), 'musée de Dinan - Dinan');
  assert.equal(MUSEUMS.length, 34);
});
test('US-2 : recherche par nom ou ville, sans tenir compte de la casse', () => {
  assert.deepEqual(searchMuseums(museums, '  RENNES  '), museums.slice(1));
  assert.deepEqual(searchMuseums(museums, 'beaux-arts'), [museums[1]]);
  assert.deepEqual(searchMuseums(museums, 'Paris'), []);
});
test('US-2 : recherche vide renvoie une copie', () => {
  for (const query of ['', ' ']) {
    const result = searchMuseums(museums, query);
    assert.deepEqual(result, museums);
    assert.notEqual(result, museums);
  }
});
test('US-3 : recherche par identifiant', () => {
  assert.equal(findMuseum(museums, '2'), museums[1]);
  assert.equal(findMuseum(museums, '0'), undefined);
});
test('Palier 3 : comptage par département', () => {
  assert.deepEqual(countByDepartment(museums), { "Côtes-d'Armor": 1, 'Ille-et-Vilaine': 2 });
  assert.deepEqual(countByDepartment([]), {});
});
