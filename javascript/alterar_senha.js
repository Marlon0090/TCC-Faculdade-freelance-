document.querySelector('.btn').addEventListener('click', function () {
    // Coleta os dados do formulário
    var currentPassword = document.getElementById('current-password').value;
    var newPassword = document.getElementById('new-password').value;
    var confirmPassword = document.getElementById('confirm-password').value;

    // Envia os dados via fetch para o PHP
    fetch('atualizar_senha.php', {
        method: 'POST',
        body: new URLSearchParams({
            'current-password': currentPassword,
            'new-password': newPassword,
            'confirm-password': confirmPassword
        })
    })
        .then(response => response.json())
        .then(data => {
            if (data.success) {
                alert(data.message); // Exibe a mensagem de sucesso
            } else {
                alert(data.message); // Exibe a mensagem de erro
            }
        })
        .catch(error => {
            alert('Erro ao tentar atualizar a senha.');
        });
});
