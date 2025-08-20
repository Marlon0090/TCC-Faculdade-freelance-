$(document).ready(function () {
  $("#myBtn").click(function () {
    $("#myModal").modal();
  });
});

// Função logar() fora do evento DOMContentLoaded
function logar(event) {
  event.preventDefault(); // Impede o envio do formulário

  const email = document.getElementById('cxemail').value;
  const senha = document.getElementById('cxsenha').value;

  // Verifique se os campos não estão vazios
  if (!email || !senha) {
    alert("Por favor, preencha todos os campos.");
    return;
  } else {
    alert("Login realizado com sucesso!");  // Alerta de sucesso
  }

  // Envia os dados para o PHP (verifica_login.php)
  fetch('php/verifica_login.php', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ email, senha })  // Envia email e senha no corpo da requisição
  })
    .then(response => response.json())  // Converte a resposta em JSON
    .then(data => {
      if (data.success) {
        // Se o login for bem-sucedido
        sessionStorage.setItem("logado", "true");
        sessionStorage.setItem("nomeUsuario", email);  // Armazena o nome de usuário (email)
        $('#myModal').modal('hide');  // Fecha o modal
        atualizarHeader();  // Atualiza a interface
      } else {
        // Se o login falhar
        alert("Usuário ou senha inválidos.");
      }
    })
    .catch(error => {
      console.error("Erro ao tentar logar:", error);
    });
}

// Função para atualizar o header quando o usuário estiver logado

function atualizarHeader() {
  const isLogado = sessionStorage.getItem("logado") === "true";

  if (isLogado) {
    const dropdown = document.getElementById("dropdown-user");
    if (dropdown) dropdown.style.display = "inline-block";

    const loginBtn = document.querySelector(".shadow__btn[data-target='#myModal']");
    if (loginBtn) loginBtn.style.display = "none";

    const cadastroBtn = document.querySelector(".cadastro-btn");
    if (cadastroBtn) cadastroBtn.style.display = "none";
  }
}
document.addEventListener("DOMContentLoaded", atualizarHeader);

// Função para fazer logout (sair do sistema)

document.addEventListener("DOMContentLoaded", () => {
  const logoutBtn = document.getElementById("logout-btn");

  if (logoutBtn) {
    logoutBtn.addEventListener("click", (e) => {
      e.preventDefault();

      // Limpa o login
      sessionStorage.removeItem("logado");

      // Redireciona (para a home ou onde quiser)
      window.location.href = "index.html";
    });
  }
});

