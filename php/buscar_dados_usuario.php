<?php
session_start();
require_once 'conexao.php';

header('Content-Type: application/json');

if (!isset($_SESSION['usuario_id'])) {
  http_response_code(401);
  echo json_encode(["status" => "erro", "message" => "Não autenticado."]);
  exit;
}

$usuario_id = $_SESSION['usuario_id'];

$sql = "SELECT cpf, data_nascimento, cidade, tipo_servico FROM usuarios WHERE id = ?";
$stmt = $conn->prepare($sql);
$stmt->bind_param("i", $usuario_id);
$stmt->execute();
$stmt->bind_result($cpf, $data_nascimento, $cidade, $tipo_servico);

if ($stmt->fetch()) {
  echo json_encode([
    "status" => "sucesso",
    "cpf" => $cpf,
    "data_nascimento" => date('d/m/Y', strtotime($data_nascimento)),
    "cidade" => $cidade,
    "tipo_servico" => $tipo_servico
  ]);
} else {
  echo json_encode(["status" => "erro", "message" => "Usuário não encontrado."]);
}

$stmt->close();
$conn->close();
?>
