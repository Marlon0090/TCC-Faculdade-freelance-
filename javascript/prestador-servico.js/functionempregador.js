function exibirDetalhesProfissional() {
  const params = new URLSearchParams(window.location.search);
  const slug = decodeURIComponent(params.get("slug") || "");

  const profissional = prestadores.find(p => p.slug === slug);

  const container = document.getElementById("detalhes-profissional");

  if (!profissional) {
    container.innerHTML = "<p>Profissional não encontrado 😢</p>";
    return;
  }

  container.innerHTML = `
      <img src="${profissional.foto}" alt="${profissional.nome}" />
      <h1>${profissional.nome}</h1>
      <p>${profissional.experiencia}</p>
      <div class="avaliacao">${profissional.avaliacao}</div>
      <button onclick="alert('Solicitação enviada para ${profissional.nome}!')">Contratar</button>
    `;
}

window.addEventListener("DOMContentLoaded", exibirDetalhesProfissional);