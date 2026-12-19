const products = [
    { name: "Наггенсы (6 шт)", price: 80 },
    { name: "Кура грил", price: 300 },
    { name: "Куриные ребрышки", price: 130 }
]
const productCards = [
    '6nugget.png',
    'chickGril.jpg',
    'chickRibs.jpg'
]

const productGrid = document.getElementById('productGrid')
const loadMoreButt = document.getElementById('loadMoreButt')

function renderProduct(product) {
    const card = document.createElement('div')
    card.className = 'productCard'

    card.innerHTML = `
        <div class="productImage">${product.image}</div>
        <div class="productName">${product.name}</div>
        <div class="productPrice">${product.price}</div>
    `;

    productGrid.appendChild(card);
}

loadMoreButt.addEventListener('click', () => {
    const remainingProducts = products.slice(3);
    
    if (remainingProducts.length > 0) {
        remainingProducts.forEach(renderProduct);
        loadMoreButt.textContent = "Товары закончились";
        loadMoreButt.disabled = true;
        loadMoreButt.style.opacity = "0.5";
        loadMoreButt.style.cursor = "default";
    }
});