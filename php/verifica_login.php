<?php

include("conexao.php");

session_start(); // Inicia a sessão

header('Content-Type: application/json');

// Obtém os dados enviados via JSON
$dados = json_decode(file_get_contents("php://input"), true);

$email = $dados['email'];
$senha = $dados['senha'];

// Prepara a consulta para verificar o usuário no banco de dados
$stmt = $conn->prepare("SELECT * FROM usuarios WHERE email = ?");
$stmt->bind_param("s", $email);
$stmt->execute();

$result = $stmt->get_result();

// Verifica se o usuário existe
if ($result->num_rows > 0) {
    $usuario = $result->fetch_assoc();

    // Verifica se a senha fornecida corresponde à senha criptografada no banco
    if (password_verify($senha, $usuario['senha'])) {
        // Armazena o ID, e-mail e nome do usuário na sessão
        $_SESSION['usuario_id'] = $usuario['id'];
        $_SESSION['email'] = $usuario['email'];
        $_SESSION['nomeUsuario'] = $usuario['nome']; // Adiciona o nome do usuário na sessão

        echo json_encode(["success" => true, "nomeUsuario" => $usuario['nome']]);
    } else {
        echo json_encode(["success" => false, "message" => "Senha incorreta."]);
    }
} else {
    echo json_encode(["success" => false, "message" => "Usuário não encontrado."]);
}

$conn->close();
?>