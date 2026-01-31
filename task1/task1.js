const div = document.getElementById('container');
const ul = document.createElement('ul');
div.appendChild(ul);

const children = [
    { name: 'Alice', marks: 85 },
    { name: 'Bob', marks: 92 },
    { name: 'Charlie', marks: 78 },
    { name: 'Diana', marks: 90 }
];

children.forEach(child => {
    const li = document.createElement('li');
    li.innerText = `${child.name} - ${child.marks}`;
    ul.appendChild(li);

    // change the text background color of each list item

    li.style.backgroundColor = child.marks >= 90 ? 'lightgreen' : 'lightcoral';

    
});
