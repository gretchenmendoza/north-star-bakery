'use strict';
const products = [
  { id: 'breads', name: 'Breads' },
  { id: 'pastries', name: 'Pastries' },
  { id: 'cakes', name: 'Cakes' }
];
const storageKey = 'northStarBakeryFavorites';
let favorites = [];
function loadFavorites() {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey) || '[]');
    favorites = Array.isArray(saved) ? products.filter(p => saved.includes(p.id)).map(p => p.id) : [];
  } catch { favorites = []; }
}
function saveFavorites() {
  try { localStorage.setItem(storageKey, JSON.stringify(favorites)); return true; }
  catch { return false; }
}
function renderFavorites(saved = true) {
  const list = document.getElementById('favorites-list');
  list.replaceChildren();
  products.filter(p => favorites.includes(p.id)).forEach(p => {
    const item = document.createElement('li');
    item.textContent = p.name;
    list.append(item);
  });
  document.querySelectorAll('.favorite-button').forEach(button => {
    const selected = favorites.includes(button.dataset.product);
    button.setAttribute('aria-pressed', String(selected));
    button.textContent = `${selected ? 'Remove' : 'Add'} ${button.dataset.product} ${selected ? 'from' : 'to'} favorites`;
  });
  document.getElementById('favorites-status').textContent = (favorites.length ? `${favorites.length} favorite${favorites.length === 1 ? '' : 's'} selected.` : 'No favorites yet.') + (saved ? '' : ' Browser storage is unavailable; changes may not persist.');
}
function toggleFavorite(id) {
  if (!products.some(p => p.id === id)) return;
  favorites = favorites.includes(id) ? favorites.filter(item => item !== id) : [...favorites, id];
  renderFavorites(saveFavorites());
}
const validationRules = [
  { id: 'name', check: value => value.trim().length >= 2, message: 'Enter your name (at least 2 characters).' },
  { id: 'email', check: value => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim()), message: 'Enter a valid email address, such as name@example.com.' },
  { id: 'request', check: value => ['preorder', 'question'].includes(value), message: 'Choose a request type.' },
  { id: 'details', check: value => value.trim().length >= 10, message: 'Enter at least 10 characters describing your request.' }
];
function validateField(rule) {
  const field = document.getElementById(rule.id);
  const valid = rule.check(field.value);
  field.setAttribute('aria-invalid', String(!valid));
  document.getElementById(`${rule.id}-error`).textContent = valid ? '' : rule.message;
  return valid;
}
function setupForm(form) {
  form.noValidate = true;
  const status = document.getElementById('form-status');
  validationRules.forEach(rule => {
    const field = document.getElementById(rule.id);
    const update = () => { status.textContent = ''; if (field.hasAttribute('aria-invalid')) validateField(rule); };
    field.addEventListener('input', update);
    field.addEventListener('change', update);
  });
  form.addEventListener('submit', event => {
    event.preventDefault();
    const invalid = validationRules.filter(rule => !validateField(rule));
    if (invalid.length) {
      status.textContent = 'Please correct the highlighted fields.';
      document.getElementById(invalid[0].id).focus();
    } else {
      status.textContent = 'Your request is valid. This prototype does not send requests.';
    }
  });
}
if (document.getElementById('favorites-list')) {
  loadFavorites();
  renderFavorites();
  document.querySelectorAll('.favorite-button').forEach(button => button.addEventListener('click', () => toggleFavorite(button.dataset.product)));
}
const form = document.getElementById('request-form');
if (form) setupForm(form);
