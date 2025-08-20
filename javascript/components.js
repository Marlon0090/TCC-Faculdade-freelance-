
function criarCardServico(servico) {
  const url = `freelance_oficial/screen/detalhes-profissional.html?slug=${encodeURIComponent(servico.slug)}`;
  return `
      <a href="${url}">
        <div class="card">
          <div class="icon">
            <i class="bi ${servico.icone}"></i>
          </div>
          <strong>${servico.nome}</strong>
          <div class="card__body">${servico.descricao}</div>
        </div>
      </a>
    `;
}


function carregarCards(servicos) {
  const container = document.getElementById('cards-container');
  container.innerHTML = servicos.map(criarCardServico).join('');
}

window.addEventListener('DOMContentLoaded', () => {
  carregarCards(servicos);
});
