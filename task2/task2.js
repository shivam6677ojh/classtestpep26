const h1 = document.querySelector('#heading');

h1.innerHTML = "Welcome to the Student Marks List";

h1.style.color = 'red';
h1.style.textAlign = 'center';
h1.style.backgroundColor = 'lightgray';

h1.classList.add('main-heading');

// on page load display welcome to javascript dom manipulation

window.onload = function() {
    alert("Welcome to JavaScript DOM Manipulation");
}