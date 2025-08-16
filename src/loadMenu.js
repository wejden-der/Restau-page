export default function loadMenu(content) {
  const menuDiv = document.createElement('div');
  menuDiv.innerHTML = `
    <h1>Our Menu</h1>
    <ul>
      <li>🍕 Pizza Margherita – $10</li>
      <li>🍝 Pasta Carbonara – $12</li>
      <li>🥗 Caprese Salad – $8</li>
      <li>🍮 Tiramisu – $6</li>
    </ul>
    <img src="https://source.unsplash.com/600x300/?pizza,pasta" alt="Menu">
  `;
  content.appendChild(menuDiv);
}
