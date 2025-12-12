/**
 * Digital Menu Data and Logic
 */

// Menu Data (Mock Database)
const menuData = [
  {
    id: 1,
    category: 'coffee',
    name: 'Classic Latte',
    description: 'Espresso with steamed milk and a thin layer of foam.',
    price: 4.50,
    image: 'images/coffee.png', // Using local placeholder
    available: true
  },
  {
    id: 2,
    category: 'coffee',
    name: 'Cappuccino',
    description: 'Espresso with an equal amount of steamed milk and foam.',
    price: 4.00,
    image: 'images/coffee.png',
    available: true
  },
  {
    id: 3,
    category: 'burgers',
    name: 'Gourmet Cheeseburger',
    description: 'Angus beef patty with cheddar, lettuce, tomato, and house sauce.',
    price: 12.50,
    image: 'images/burger.png',
    available: true
  },
  {
    id: 4,
    category: 'burgers',
    name: 'Mushroom Swiss',
    description: 'Beef patty topped with sautéed mushrooms and Swiss cheese.',
    price: 13.50,
    image: 'images/burger.png', // Reusing placeholder
    available: false // SOLD OUT EXAMPLE
  },
  {
    id: 5,
    category: 'breakfast',
    name: 'Avocado Toast',
    description: 'Sourdough bread topped with smashed avocado, radish, and seeds.',
    price: 8.50,
    image: 'https://placehold.co/400x400/e0e0e0/333?text=Breakfast', // Online placeholder
    available: true
  },
  {
    id: 6,
    category: 'tea',
    name: 'Earl Grey',
    description: 'Black tea flavored with oil of bergamot.',
    price: 3.50,
    image: 'https://placehold.co/400x400/e0e0e0/333?text=Tea',
    available: true
  },
  {
    id: 7,
    category: 'desserts',
    name: 'Chocolate Lava Cake',
    description: 'Warm chocolate cake with a molten center.',
    price: 7.00,
    image: 'https://placehold.co/400x400/e0e0e0/333?text=Dessert',
    available: true
  }
];

// Configuration
const categories = [
  { id: 'coffee', label: 'Coffee' },
  { id: 'tea', label: 'Tea' },
  { id: 'breakfast', label: 'Breakfast' },
  { id: 'burgers', label: 'Burgers' },
  { id: 'pizza', label: 'Pizza' },
  { id: 'desserts', label: 'Desserts' },
  { id: 'drinks', label: 'Drinks' }
];

// DOM Elements
const categoryNav = document.getElementById('category-nav');
const menuContainer = document.getElementById('menu-container');

// Initialization
document.addEventListener('DOMContentLoaded', () => {
  renderCategories();
  renderMenu();
});

/**
 * Render Category Navigation
 */
function renderCategories() {
  if (!categoryNav) return;

  categoryNav.innerHTML = categories.map((cat, index) => `
    <button class="category-btn ${index === 0 ? 'active' : ''}" 
            onclick="scrollToCategory('${cat.id}')"
            data-category="${cat.id}">
      ${cat.label}
    </button>
  `).join('');
}

/**
 * Render Menu Sections and Items
 */
function renderMenu() {
  if (!menuContainer) return;

  // Group items by category
  const groupedData = categories.map(cat => {
    return {
      ...cat,
      items: menuData.filter(item => item.category === cat.id)
    };
  }).filter(group => group.items.length > 0); // Only show categories with items

  menuContainer.innerHTML = groupedData.map(group => `
    <section id="${group.id}" class="menu-section">
      <h2 class="category-title">${group.label}</h2>
      <div class="menu-items">
        ${group.items.map(item => createMenuItemHTML(item)).join('')}
      </div>
    </section>
  `).join('');
}

/**
 * Create HTML for a Single Menu Item
 */
function createMenuItemHTML(item) {
  // Use a generic placeholder if image fails or is missing using 'onerror'
  const fallbackImage = 'https://placehold.co/400x400/f5f5f5/a0a0a0?text=No+Image';
  
  return `
    <article class="menu-item">
      <img src="${item.image}" 
           alt="${item.name}" 
           class="item-image" 
           loading="lazy"
           onerror="this.src='${fallbackImage}'">
      <div class="item-details">
        <h3 class="item-name">${item.name}</h3>
        <p class="item-desc">${item.description}</p>
        <div class="item-footer">
          <span class="item-price">$${item.price.toFixed(2)}</span>
          ${!item.available ? '<span class="item-status status-soldout">Sold Out</span>' : ''}
        </div>
      </div>
    </article>
  `;
}

/**
 * Scroll to Category Function
 */
window.scrollToCategory = (categoryId) => {
  const element = document.getElementById(categoryId);
  if (element) {
    // Offset for sticky header
    const headerOffset = 180;
    const elementPosition = element.getBoundingClientRect().top;
    const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

    window.scrollTo({
      top: offsetPosition,
      behavior: "smooth"
    });

    // Update active button state
    document.querySelectorAll('.category-btn').forEach(btn => {
      btn.classList.remove('active');
      if (btn.dataset.category === categoryId) {
        btn.classList.add('active');
      }
    });
  }
};

/**
 * Optional: Intersection Observer to update active category on scroll
 */
const observerOptions = {
  root: null,
  rootMargin: '-150px 0px -50% 0px',
  threshold: 0
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const id = entry.target.getAttribute('id');
      document.querySelectorAll('.category-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.category === id);
        if (btn.dataset.category === id) {
             btn.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
        }
      });
    }
  });
}, observerOptions);

// Observe all sections once rendered
setTimeout(() => {
  document.querySelectorAll('.menu-section').forEach(section => {
    observer.observe(section);
  });
}, 500);
