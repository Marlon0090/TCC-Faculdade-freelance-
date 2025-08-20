document.getElementById('formAvaliacao').addEventListener('submit', function (e) {
    e.preventDefault();

    const comentario = document.getElementById('comentario').value.trim();
    const estrelaSelecionada = document.querySelector('input[name="nota"]:checked');

    if (comentario === '') {
        alert('Por favor, escreva um comentário.');
        return;
    }

    if (!estrelaSelecionada) {
        alert('Por favor, selecione uma nota.');
        return;
    }

    const nota = estrelaSelecionada.value;

    // Cria o elemento do comentário
    const comentarioBox = document.createElement('div');
    comentarioBox.classList.add('comentario-box');
    comentarioBox.innerHTML = `
        <p><strong>Nota:</strong> ${'★'.repeat(nota)} ${'☆'.repeat(5 - nota)}</p>
        <p><strong>Comentário:</strong> ${comentario}</p>
        <hr>
    `;

    // Adiciona à lista
    document.getElementById('listaComentarios').prepend(comentarioBox);

    // Limpa o formulário
    this.reset();

    alert('Avaliação enviada com sucesso!');
});
