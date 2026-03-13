const itemLista = document.getElementById('itemLista');
const btnAdicionar = document.getElementById('btnAdicionar');
const lista = document.getElementById('lista');

btnAdicionar.addEventListener('click', () => {
    const itemText = itemLista.value.trim();
    if (itemText !== '') {
        const li = document.createElement('li');
        li.className = 'list-group-item';
        li.textContent = itemText;
        lista.appendChild(li);
        itemLista.value = '';
    }
});