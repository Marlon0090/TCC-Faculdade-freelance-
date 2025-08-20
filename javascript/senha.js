document.querySelector("form").addEventListener("submit", function (event) {
    event.preventDefault(); // Impede o envio do formulário para evitar o redirecionamento

    var currentPassword = document.getElementById("current-password").value;
    var newPassword = document.getElementById("new-password").value;
    var confirmPassword = document.getElementById("confirm-password").value;

    // Verificar se as senhas coincidem
    if (newPassword !== confirmPassword) {
        alert("As senhas não coincidem.");
        return;  // Impede o envio da requisição
    }

    // Enviar os dados para o servidor via Fetch
    fetch('atualizar_senha.php', {
        method: 'POST',
        body: new URLSearchParams({
            'current-password': currentPassword,
            'new-password': newPassword,
            'confirm-password': confirmPassword
        }),
        headers: {
            'Content-Type': 'application/x-www-form-urlencoded'
        }
    })
        .then(response => response.text())  // Espera a resposta como texto
        .then(data => {
            // Exibe a resposta do servidor
            alert(data);  // Aqui você pode usar a resposta para mostrar o alerta
        })
        .catch(error => {
            console.error('Erro:', error);
            alert('Erro ao tentar atualizar a senha.');
        });
});
