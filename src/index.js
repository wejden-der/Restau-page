import loadHome from './loadHome';
import loadMenu from './loadMenu';
import loadContact from './loadContact';
import './style.css';


function init() {
  const content = document.getElementById('content');
  loadHome(content);

  document.getElementById('homeBtn').addEventListener('click', () => {
    content.innerHTML = '';
    loadHome(content);
  });

  document.getElementById('menuBtn').addEventListener('click', () => {
    content.innerHTML = '';
    loadMenu(content);
  });

  document.getElementById('contactBtn').addEventListener('click', () => {
    content.innerHTML = '';
    loadContact(content);
  });
}

document.addEventListener('DOMContentLoaded', init);
