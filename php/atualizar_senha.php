<?php
session_start(); // Iniciar a sessão para obter o usuário logado

// Verificar se o usuário está logado
if (!isset($_SESSION['email'])) {
    echo json_encode(["success" => false, "message" => "Você precisa estar logado para alterar a senha."]);
    exit;
}

$email = $_SESSION['email']; // Pegando o e-mail do usuário logado

// Conectar ao banco de dados
$conn = new mysqli("localhost", "root", "", "conecta_servico");

// Verificar conexão
if ($conn->connect_error) {
    die(json_encode(["success" => false, "message" => "Erro na conexão: " . $conn->connect_error]));
}

if ($_SERVER["REQUEST_METHOD"] == "POST") {
    $currentPassword = $_POST['current-password'];
    $newPassword = $_POST['new-password'];
    $confirmPassword = $_POST['confirm-password'];

    // Verificar se a nova senha e a confirmação de senha são iguais
    if ($newPassword !== $confirmPassword) {
        echo json_encode(["success" => false, "message" => "As senhas não coincidem."]);
        exit;
    }

    // Buscar a senha atual do banco de dados usando e-mail
    $stmt = $conn->prepare("SELECT senha FROM usuarios WHERE email = ?");
    $stmt->bind_param("s", $email);
    $stmt->execute();
    $result = $stmt->get_result();

    if ($result->num_rows == 1) {
        $row = $result->fetch_assoc();
        $hashedPassword = $row['senha'];

        // Verificar se a senha atual está correta
        if (password_verify($currentPassword, $hashedPassword)) {
            // Atualizar a senha
            $newHashedPassword = password_hash($newPassword, PASSWORD_DEFAULT);
            $updateStmt = $conn->prepare("UPDATE usuarios SET senha = ? WHERE email = ?");
            $updateStmt->bind_param("ss", $newHashedPassword, $email);

            if ($updateStmt->execute()) {
                echo json_encode(["success" => true, "message" => "Senha atualizada com sucesso!"]);
            } else {
                echo json_encode(["success" => false, "message" => "Erro ao atualizar a senha."]);
            }
        } else {
            echo json_encode(["success" => false, "message" => "A senha atual está incorreta."]);
        }
    } else {
        echo json_encode(["success" => false, "message" => "Usuário não encontrado."]);
    }
}

$conn->close();
?>
