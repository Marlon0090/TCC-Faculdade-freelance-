// Recuperar Senha
document.getElementById('modalRecuperarSenha').addEventListener('submit', function (event) {
    const emailInput = document.querySelector('input[name="email"]');
    const email = emailInput.value.trim();

    // Verifica se o e-mail foi fornecido
    if (email === "") {
        alert("Por favor, insira seu e-mail.");
        event.preventDefault();
        return;
    }

    // Enviar o formulário via AJAX (ou pode continuar com a ação padrão do form)
    // Aqui você pode fazer um POST via AJAX para evitar recarregar a página se preferir.
    // Exemplo simples usando fetch (ajustes necessários no backend para isso):

    fetch('recuperar_senha.php', {
        method: 'POST',
        body: JSON.stringify({ email: email }),
        headers: {
            'Content-Type': 'application/json',
        },
    })
        .then(response => response.json())
        .then(data => {
            if (data.success) {
                alert("Link de recuperação enviado para o seu e-mail!");
            } else {
                alert("E-mail não encontrado.");
            }
        })
        .catch(error => {
            console.error('Erro:', error);
            alert('Houve um erro, tente novamente.');
        });

    event.preventDefault();  // Impede o envio normal do formulário, se preferir AJAX.
});
