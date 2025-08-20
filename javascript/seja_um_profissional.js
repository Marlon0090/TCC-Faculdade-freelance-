function registrarFotografo() {
    const imagemInput = document.getElementById("imagem");
    const nome = document.getElementById('nome').value;
    const descricao = document.getElementById('descricao').value;
    const contato = document.getElementById('contato').value;
    const categoria = document.getElementById('categoria').value;
    const preco = document.getElementById('preco').value;
    const disponibilidade = document.getElementById('disponibilidade').value;
    const localizacao = document.getElementById('localizacao').value;
    const politica = document.getElementById('politica').checked

    document.getElementById('info-nome').textContent = nome;
    document.getElementById('info-descricao').textContent = descricao;
    document.getElementById('info-contato').textContent = contato;
    document.getElementById('info-categoria').textContent = categoria;
    document.getElementById('info-preco').textContent = preco;
    document.getElementById('info-disponibilidade').textContent = disponibilidade;
    document.getElementById('info-localizacao').textContent = localizacao;

    // Exibir imagem de perfil, se carregada
    const imagemPreview = document.getElementById("info-imagem");
    if (imagemInput.files && imagemInput.files[0]) {
        const reader = new FileReader();
        reader.onload = function (e) {
            imagemPreview.src = e.target.result;
        };
        reader.readAsDataURL(imagemInput.files[0]);
    } else {
        imagemPreview.src = ""; // Limpa se nenhuma imagem for selecionada
    }

    if (nome === "" || descricao === "" || contato === "" || categoria === "" || preco === "" ||
        disponibilidade === "" || localizacao === "" || !politica) {
        alert("Por favor, preencha todos os campos!");
        alert("Você precisa aceitar o termo política de privacidade")
    } else {
        alert("Dados cadastrados com sucesso!");
        document.getElementById('cadastroForm').style.display = 'none';
        document.getElementById('infoFotografo').style.display = 'block';
    }
}
