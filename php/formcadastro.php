<?php
include 'conexao.php';

$nome = $_POST['nome'];
$email = $_POST['email'];
$cpf = $_POST['cpf'];
$data_nascimento = $_POST['data_nascimento'];
$senha = password_hash($_POST['senha'], PASSWORD_DEFAULT);

// Converte data de dd/mm/aaaa para yyyy-mm-dd
$data_nascimento = DateTime::createFromFormat('d/m/Y', $data_nascimento)->format('Y-m-d');

// Verifica se o e-mail ou CPF já estão cadastrados
$verifica = $conn->prepare("SELECT * FROM usuarios WHERE email = ? OR cpf = ?");
$verifica->bind_param("ss", $email, $cpf);
$verifica->execute();
$result = $verifica->get_result();

if ($result->num_rows > 0) {
    echo "E-mail ou CPF já cadastrado!";
    exit;
}

// Insere no banco
$stmt = $conn->prepare("INSERT INTO usuarios (nome, email, cpf, data_nascimento, senha) VALUES (?, ?, ?, ?, ?)");
$stmt->bind_param("sssss", $nome, $email, $cpf, $data_nascimento, $senha);

if ($stmt->execute()) {
    header("Location: ../index.html");
    exit;
} else {
    echo "Erro ao cadastrar: " . $stmt->error;
}
?>

