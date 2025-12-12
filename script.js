// Menu Data Object - Easy to replace with JSON/Database response
const menuData = [
    // Coffee
    {
        id: 1,
        name: "Espresso",
        category: "Coffee",
        price: "$3.00",
        description: "Rich and bold single shot espresso.",
        image: "images/espresso.png",
        available: true
    },
    {
        id: 2,
        name: "Latte",
        category: "Coffee",
        price: "$4.50",
        description: "Smooth steamed milk poured over espresso.",
        image: "images/espresso.png",
        available: true
    },
    {
        id: 3,
        name: "Cappuccino",
        category: "Coffee",
        price: "$4.50",
        description: "Espresso with equal parts steamed milk and foam.",
        image: "images/espresso.png",
        available: true
    },

    // Tea
    {
        id: 4,
        name: "Earl Grey",
        category: "Tea",
        price: "$3.50",
        description: "Fragrant black tea with bergamot oil.",
        image: "images/tea.png",
        available: true
    },
    {
        id: 5,
        name: "Green Tea",
        category: "Tea",
        price: "$3.50",
        description: "Refreshing and antioxidant-rich green tea.",
        image: "images/tea.png",
        available: true
    },

    // Burgers
    {
        id: 6,
        name: "Classic Cheese",
        category: "Burgers",
        price: "$12.00",
        description: "Juicy beef patty, cheddar, lettuce, tomato, house sauce.",
        image: "images/burger.png",
        available: true
    },
    {
        id: 7,
        name: "Mushroom Swiss",
        category: "Burgers",
        price: "$13.50",
        description: "Beef patty topped with sautéed mushrooms and swiss cheese.",
        image: "images/burger.png",
        available: true
    },

    // Desserts
    {
        id: 8,
        name: "Cheesecake",
        category: "Desserts",
        price: "$6.00",
        description: "Creamy classic cheesecake with berry compote.",
        image: "images/cake.png",
        available: true
    },
    {
        id: 9,
        name: "Brownie",
        category: "Desserts",
        price: "$5.00",
        description: "Warm fudgy brownie served with vanilla ice cream.",
        image: "images/cake.png",
        available: true
    }
];

// Group items by category
const groupByCategory = (items) => {
    return items.reduce((groups, item) => {
        const category = item.category;
        if (!groups[category]) {
            groups[category] = [];
        }
        groups[category].push(item);
        return groups;
    }, {});
};

// Render Functions
function renderMenu() {
    const menuContainer = document.getElementById('menu-container');
    const categoryList = document.getElementById('category-list');

    const groupedData = groupByCategory(menuData);
    const categories = Object.keys(groupedData);

    // clear content
    menuContainer.innerHTML = '';
    categoryList.innerHTML = '';

    // Render Categories and Menu Items
    categories.forEach((category, index) => {
        // 1. Create Category Tab
        const navItem = document.createElement('li');
        const navBtn = document.createElement('button');
        navBtn.className = `cat-btn ${index === 0 ? 'active' : ''}`; // Active first by default
        navBtn.textContent = category;
        navBtn.onclick = () => scrollToCategory(category, navBtn);
        navItem.appendChild(navBtn);
        categoryList.appendChild(navItem);

        // 2. Create Category Section
        const section = document.createElement('section');
        section.className = 'menu-category-section';
        section.id = `cat-${category}`;

        // Title
        const title = document.createElement('h2');
        title.className = 'category-title';
        title.textContent = category;
        section.appendChild(title);

        // Grid for items
        const itemsList = document.createElement('div');
        itemsList.className = 'menu-items-grid';

        // Items
        groupedData[category].forEach(item => {
            if (!item.available) return;

            const itemCard = document.createElement('div');
            itemCard.className = 'menu-item';

            // Allow broken images to fallback neatly if needed, but for now standard img
            // Using placeholder color if image fails loading or generate_image hasn't run yet
            itemCard.innerHTML = `
                <img src="${item.image}" alt="${item.name}" class="item-img" onerror="this.onerror=null; this.parentElement.style.backgroundColor='#eee'; this.style.display='none';">
                <div class="item-content">
                    <div class="item-header">
                        <h3 class="item-name">${item.name}</h3>
                        <span class="item-price">${item.price}</span>
                    </div>
                    <p class="item-desc">${item.description}</p>
                </div>
            `;
            itemsList.appendChild(itemCard);
        });

        section.appendChild(itemsList);
        menuContainer.appendChild(section);
    });
}

// Scroll Handling
function scrollToCategory(category, btnElement) {
    const targetSection = document.getElementById(`cat-${category}`);
    if (targetSection) {
        // Smooth scroll
        targetSection.scrollIntoView({ behavior: 'smooth' });

        // Update Active State
        document.querySelectorAll('.cat-btn').forEach(btn => btn.classList.remove('active'));
        btnElement.classList.add('active');
    }
}

// Intersection Observer for Scroll Spy (Update active tab on scroll)
function setupScrollSpy() {
    const sections = document.querySelectorAll('.menu-category-section');
    const navBtns = document.querySelectorAll('.cat-btn');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.id.replace('cat-', '');
                // Find corresponding button
                navBtns.forEach(btn => {
                    if (btn.textContent === id) {
                        document.querySelectorAll('.cat-btn').forEach(b => b.classList.remove('active'));
                        btn.classList.add('active');

                        // Scroll nav to keep active button in view
                        btn.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
                    }
                });
            }
        });
    }, {
        threshold: 0.5,
        rootMargin: "-100px 0px -50% 0px" // Adjust to trigger when section is in upper-mid view
    });

    sections.forEach(section => observer.observe(section));
}

// Init
document.addEventListener('DOMContentLoaded', () => {
    renderMenu();
    setupScrollSpy();
});
