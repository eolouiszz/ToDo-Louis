let input = document.getElementById('input');
let criar = document.getElementById('criar');
let ul = document.getElementById('ul');

function salvarTarefas() {
    const tarefas = [];
    ul.querySelectorAll('li').forEach(li => {
        const texto = li.querySelector('span').textContent;
        const feita = li.querySelector('input[type="checkbox"]').checked;
        tarefas.push({ texto, feita });
    });
    localStorage.setItem('tarefas', JSON.stringify(tarefas));
}

function criarTarefa(texto, feita = false) {
    const li = document.createElement('li');

    const cubinho = document.createElement('input');
    cubinho.type = 'checkbox';
    cubinho.checked = feita;

    const span = document.createElement('span');
    span.textContent = texto;
    span.style.transition = 'all 0.3s ease';
    if (feita) span.style.textDecoration = 'line-through';

    const btnDelete = document.createElement('button');
    btnDelete.textContent = '❌';
    btnDelete.classList.add('btnDelete');
    btnDelete.style.transition = 'all 0.2s ease';

    cubinho.onchange = () => {
        span.style.textDecoration = cubinho.checked ? 'line-through' : 'none';
        span.style.color = cubinho.checked ? '#888' : '#000';
        salvarTarefas();
    };

    btnDelete.onclick = () => {
        li.remove();
        salvarTarefas();
    };

    li.append(cubinho, span, btnDelete);
    ul.appendChild(li);
}

window.addEventListener('load', () => {
    const tarefasSalvas = JSON.parse(localStorage.getItem('tarefas') || '[]');
    tarefasSalvas.forEach(t => criarTarefa(t.texto, t.feita));
});

criar.addEventListener('click', () => {
    const valor = input.value.trim();
    if (!valor) return;
    input.value = '';
    criarTarefa(valor);
    salvarTarefas();
});