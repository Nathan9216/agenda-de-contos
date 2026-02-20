// Carrega contatos salvos ou inicia array vazio
let contatos = JSON.parse(localStorage.getItem('contatos')) || [];

const form = document.getElementById('formContato');
const filtroInput = document.getElementById('filtro');
const listaContatos = document.getElementById('listaContatos');
const totalContatosEl = document.getElementById('totalContatos');
const mensagemVazia = document.getElementById('mensagemVazia');

function renderizarContatos(lista = contatos) {
  listaContatos.innerHTML = '';

  if (lista.length === 0) {
    mensagemVazia.style.display = 'block';
  } else {
    mensagemVazia.style.display = 'none';
    
    lista.forEach(contato => {
      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td>${contato.nome}</td>
        <td>${contato.email}</td>
        <td>${contato.telefone}</td>
      `;
      listaContatos.appendChild(tr);
    });
  }

  totalContatosEl.textContent = `Total de contatos: ${lista.length}`;
}

function salvarContatos() {
  localStorage.setItem('contatos', JSON.stringify(contatos));
}

// Adicionar novo contato
form.addEventListener('submit', function(e) {
  e.preventDefault();

  const nome = document.getElementById('nome').value.trim();
  const email = document.getElementById('email').value.trim();
  const telefone = document.getElementById('telefone').value.trim();

  if (!nome || !email || !telefone) return;

  contatos.push({ nome, email, telefone });
  salvarContatos();
  renderizarContatos();

  form.reset();
});

// Filtrar contatos
filtroInput.addEventListener('input', function() {
  const termo = this.value.toLowerCase().trim();

  const filtrados = contatos.filter(c => 
    c.nome.toLowerCase().includes(termo) ||
    c.email.toLowerCase().includes(termo) ||
    c.telefone.toLowerCase().includes(termo)
  );

  renderizarContatos(filtrados);
});

// Carrega a lista ao abrir a página
renderizarContatos();