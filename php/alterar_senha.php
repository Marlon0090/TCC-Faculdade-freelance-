<?php
session_start();
require_once 'db_connection.php'; // Conexão com o banco de dados

header('Content-Type: application/json'); // Define o tipo de resposta como JSON

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    // Obtenha as senhas do formulário
    $current_password = $_POST['current_password'];
    $new_password = $_POST['new_password'];
}

// Verifica se as variáveis estão definidas
if (empty($current_password) || empty($new_password)) {
    echo json_encode(["success" => false, "message" => "Por favor, preencha todos os campos."]);
    exit;
}

// Obtém o ID do usuário (supondo que você tenha um sistema de login e o ID está salvo na sessão)
if (!isset($_SESSION['user_id'])) {
    echo json_encode(["success" => false, "message" => "Usuário não autenticado."]);
    exit;
}

$userId = $_SESSION['user_id']; // Exemplo

// Recupera a senha atual do banco de dados
$query = "SELECT password FROM usuarios WHERE id = ?";
$stmt = $pdo->prepare($query);
$stmt->execute([$userId]);
$storedPassword = $stmt->fetchColumn();

// Verifica se a senha atual está correta
if (!password_verify($current_password, $storedPassword)) {
    echo json_encode(["success" => false, "message" => "Senha atual incorreta."]);
    exit;
}

// Criptografa a nova senha
$newHashedPassword = password_hash($new_password, PASSWORD_DEFAULT);

// Atualiza a senha no banco de dados
$updateQuery = "UPDATE usuarios SET password = ? WHERE id = ?";
$stmt = $pdo->prepare($updateQuery);
$stmt->execute([$newHashedPassword, $userId]);

echo json_encode(["success" => true, "message" => "Senha atualizada com sucesso."]);
exit;
?>