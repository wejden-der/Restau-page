export default function loadContact(content) {
  const contactDiv = document.createElement('div');
  contactDiv.innerHTML = `
    <h1>Contact Us</h1>
    <p>📞 Phone: +216 12 345 678</p>
    <p>📧 Email: info@labellavita.com</p>
    <p>📍 Address: Main Street, Tunis</p>
    <img src="https://source.unsplash.com/600x300/?restaurant,location" alt="Contact">
  `;
  content.appendChild(contactDiv);
}
