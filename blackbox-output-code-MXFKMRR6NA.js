function searchProduce() {
    const query = document.getElementById('search').value.toLowerCase();
    const items = document.querySelectorAll('.item');
    items.forEach(item => {
        const name = item.querySelector('h3').textContent.toLowerCase();
        item.style.display = name.includes(query) ? 'block' : 'none';
    });
}