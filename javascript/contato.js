document.getElementById('formContato').addEventListener('submit', function (e) {
    e.preventDefault(); // Impede o envio tradicional
    const nome = document.getElementById('nome').value.trim();
    const email = document.getElementById('email').value.trim();
    const mensagem = document.getElementById('mensagem').value.trim();
    

    if (nome === '' || email === '' || mensagem === '') {
        alert('Por favor, preencha todos os campos.');
    } else {
        // Aqui você pode enviar via AJAX, exibir feedback, etc.
        alert('Mensagem enviada com sucesso!');
        this.reset(); // Limpa o formulário
    }

    document.getElementById('mensagemFeedback').textContent = "Mensagem enviada com sucesso!";
    document.getElementById('mensagemFeedback').style.display = "block";

});
