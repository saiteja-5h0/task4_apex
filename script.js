// ----- TO-DO LIST -----
function loadTasks() {
  const tasks = JSON.parse(localStorage.getItem('tasks')) || [];
  const taskList = document.getElementById('taskList');
  taskList.innerHTML = '';
  tasks.forEach((task, i) => {
    const li = document.createElement('li');
    li.textContent = task;
    li.onclick = () => {
      tasks.splice(i, 1);
      localStorage.setItem('tasks', JSON.stringify(tasks));
      loadTasks();
    };
    taskList.appendChild(li);
  });
}

function addTask() {
  const input = document.getElementById('taskInput');
  const task = input.value.trim();
  if (task) {
    const tasks = JSON.parse(localStorage.getItem('tasks')) || [];
    tasks.push(task);
    localStorage.setItem('tasks', JSON.stringify(tasks));
    input.value = '';
    loadTasks();
  }
}

if (document.getElementById('taskList')) loadTasks();

// ----- PRODUCT LISTING -----
const products = [
  { name: 'Smartphone', category: 'electronics', price: 1200, rating: 4.5 },
  { name: 'T-shirt', category: 'clothing', price: 350, rating: 4.0 },
  { name: 'Laptop', category: 'electronics', price: 2500, rating: 4.8 },
  { name: 'Novel Book', category: 'books', price: 450, rating: 4.2 },
  { name: 'Jeans', category: 'clothing', price: 900, rating: 3.9 },
  { name: 'Charger', category: 'electronics', price: 300, rating: 4.3 }
];

function filterAndDisplayProducts() {
  const category = document.getElementById('categoryFilter').value;
  const price = document.getElementById('priceFilter').value;
  const sortBy = document.getElementById('sortBy').value;

  let filtered = [...products];

  if (category !== 'all') {
    filtered = filtered.filter(p => p.category === category);
  }

  if (price !== 'all') {
    filtered = filtered.filter(p => {
      if (price === 'low') return p.price < 500;
      if (price === 'medium') return p.price >= 500 && p.price <= 1000;
      if (price === 'high') return p.price > 1000;
    });
  }

  if (sortBy === 'rating') {
    filtered.sort((a, b) => b.rating - a.rating);
  } else if (sortBy === 'price') {
    filtered.sort((a, b) => a.price - b.price);
  }

  const container = document.getElementById('productContainer');
  container.innerHTML = '';

  filtered.forEach((product, index) => {
    const div = document.createElement('div');
    div.className = 'product';
    div.innerHTML = `
      <strong>${product.name}</strong><br/>
      Category: ${product.category}<br/>
      Price: ₹${product.price}<br/>
      Rating: ${product.rating}
    `;
    container.appendChild(div);

    // Delay each card's fade-in for a staggered effect
    setTimeout(() => {
      div.classList.add('show');
    }, index * 100);
  });
}

if (document.getElementById('productContainer')) {
  document.getElementById('categoryFilter').onchange = filterAndDisplayProducts;
  document.getElementById('priceFilter').onchange = filterAndDisplayProducts;
  document.getElementById('sortBy').onchange = filterAndDisplayProducts;
  filterAndDisplayProducts();
}