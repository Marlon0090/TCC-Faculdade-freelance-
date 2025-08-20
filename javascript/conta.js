// Lista global de cidades válidas
let cidadesValidas = [];

// Carrega cidades de SP (ID do estado = 35)
function carregarCidades(inputValue = '') {
  fetch('https://servicodados.ibge.gov.br/api/v1/localidades/estados/35/municipios')
    .then(response => response.json())
    .then(data => {
      const datalist = document.getElementById('city-list');
      datalist.innerHTML = '';

      // Atualiza a lista de cidades válidas
      cidadesValidas = data.map(cidade => cidade.nome.toLowerCase());

      // Filtra as cidades conforme o input
      const filtradas = data.filter(cidade =>
        cidade.nome.toLowerCase().includes(inputValue.toLowerCase())
      );

      filtradas.forEach(cidade => {
        const option = document.createElement('option');
        option.value = cidade.nome;
        datalist.appendChild(option);
      });
    })
    .catch(error => {
      console.error('Erro ao carregar cidades:', error);
    });
}

// Carrega todas as cidades ao abrir a página
document.addEventListener('DOMContentLoaded', () => {
  carregarCidades();
});

// Evento para atualizar datalist conforme o usuário digita
const cityInput = document.getElementById('city');
let timer;
cityInput.addEventListener('input', () => {
  clearTimeout(timer);
  timer = setTimeout(() => {
    carregarCidades(cityInput.value);
  }, 400);
});

// Abas da página de conta
const tabs = document.querySelectorAll('.tab');
const contents = document.querySelectorAll('.tab-content');

tabs.forEach(tab => {
  tab.addEventListener('click', () => {
    tabs.forEach(t => t.classList.remove('active'));
    tab.classList.add('active');

    contents.forEach(content => content.classList.add('hidden'));

    const activeContent = document.getElementById(tab.dataset.tab);
    activeContent.classList.remove('hidden');
  });
});

// Botão "Salvar" - Enviar dados do perfil
document.getElementById('save-info').addEventListener('click', function (e) {
  const cidade = document.getElementById('city').value.trim().toLowerCase();

  if (!cidadesValidas.includes(cidade)) {
    e.preventDefault();
    alert('Por favor, selecione uma cidade válida da lista.');
    return;
  }

  const cpf = document.getElementById('cpf').value.trim();
  const birthdate = document.getElementById('birthdate').value.trim();
  const serviceType = document.getElementById('service-type').value;

  // Envia via POST para conta.php
  fetch('../php/conta.php', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      cpf: cpf,
      data_nascimento: birthdate, // <- nome igual ao PHP
      cidade: cidade,             // <- nome igual ao PHP
      tipo_servico: serviceType   // <- nome igual ao PHP
    })
  })
    .then(response => response.json())
    .then(result => {
      // Exibe a resposta via alert
      alert(result.message);
    })
    .catch(error => {
      console.error('Erro:', error);
      alert('Erro ao salvar os dados.');
    });
});

// Função de validação de senha
function validarSenha() {
  const currentPassword = document.getElementById('current-password').value;
  const newPassword = document.getElementById('new-password').value;
  const confirmPassword = document.getElementById('confirm-password').value;

  if (!currentPassword || !newPassword || !confirmPassword) {
    alert('Preencha todos os campos de senha.');
    return false;
  }

  if (newPassword !== confirmPassword) {
    alert('As novas senhas não coincidem.');
    return false;
  }

  const senhaRegex = /^(?=.*[A-Z])(?=.*[0-9]).{8,}$/;
  if (!senhaRegex.test(newPassword)) {
    alert('A nova senha deve ter pelo menos 8 caracteres, com uma letra maiúscula e um número.');
    return false;
  }

  return true;
}

// Atualizar senha
document.getElementById('update-password').addEventListener('click', function (e) {
  e.preventDefault();

  if (!validarSenha()) return;

  const currentPassword = document.getElementById('current-password').value;
  const newPassword = document.getElementById('new-password').value;

  fetch('../php/alterar_senha.php', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      current_password: currentPassword,
      new_password: newPassword
    })
  })
    .then(response => response.json())
    .then(result => {
      alert(result.message);
    })
    .catch(error => {
      console.error('Erro:', error);
      alert('Erro ao alterar a senha.');
    });
});
