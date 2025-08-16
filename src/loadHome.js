export default function loadHome(content) {
  const homeDiv = document.createElement('div');
  homeDiv.innerHTML = `
    <h1>Welcome to Our Restaurant</h1>
    <p>Best food in town, made with love.</p>
    <img src="https://via.placeholder.com/300" alt="restaurant">
  `;
  content.appendChild(homeDiv);
}

