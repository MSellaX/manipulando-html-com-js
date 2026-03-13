const inputTarefa = document.getElementById('inputTarefa');
const btnAdicionar = document.getElementById('btnAdicionar');
const listaTarefas = document.getElementById('listaTarefas');
const mensagem = document.getElementById('mensagem');

btnAdicionar.addEventListener('click', () => {
    const tarefaText = inputTarefa.value.trim();

    if (tarefaText === '') {
        mensagem.innerHTML = '<div class="alert alert-danger">Tarefa vazia!</div>';
        return;
    }

    const li = document.createElement('li');
    li.className = 'list-group-item d-flex  justify-content-between align-items-center';

    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.className = 'form-check-input me-2';

    const tarefaTexto = document.createElement('span');
    tarefaTexto.textContent = tarefaText;

    checkbox.addEventListener('change', () => {
        if (checkbox.checked) {
            li.classList.add('completed');
        } else {
            li.classList.remove('completed');
        }
    });

    const btnRemover = document.createElement('button');
    btnRemover.type = 'button';
    btnRemover.className = 'btn btn-sm btn-danger';
    btnRemover.textContent = 'Remover';

    btnRemover.addEventListener('click', () => {
        listaTarefas.removeChild(li);
    });
   
    li.appendChild(checkbox);
    li.appendChild(tarefaTexto); 
    li.appendChild(btnRemover);
    listaTarefas.appendChild(li);

    inputTarefa.value = '';
    mensagem.innerHTML = '<div class="alert alert-success">Tarefa adicionada com sucesso!</div>';
});