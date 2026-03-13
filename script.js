const inputTarefa = document.getElementById('inputTarefa');
const btnAdicionar = document.getElementById('btnAdicionar');
const listaTarefas = document.getElementById('listaTarefas');
const mensagem = document.getElementById('mensagem');

btnAdicionar.addEventListener('click', () => {
    const tarefaText = inputTarefa.value.trim();
    if (tarefaText === '') {
        mensagem.innerHTML = '<div class="alert alert-danger">Tarefa vazia!';
    } else {
        const li = document.createElement('li');
        li.className = 'list-group-item';
        li.textContent = tarefaText;
        listaTarefas.appendChild(li);
        inputTarefa.value = '';
        mensagem.innerHTML = '<div class="alert alert-success">Tarefa adicionada com sucesso!</div>';
    }
});