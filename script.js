// Select HTML elements
const heading = document.getElementById('heading');
const button = document.getElementById('action-btn');

let count = 0;

// Add a click event listener to the button
button.addEventListener('click', () => {
  count++;
  heading.textContent = `Clicked ${count} time${count === 1 ? '' : 's'}!`;
  heading.style.color = '#007bff';
});
