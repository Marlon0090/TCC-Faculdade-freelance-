<?php
session_start();
require_once 'conexao.php'; // Arquivo com sua conexão ao banco

header('Content-Type: application/json');

// Verifica se o usuário está logado
if (!isset($_SESSION['usuario_id'])) {
  http_response_code(401); // Não autorizado
  echo json_encode(["status" => "erro", "message" => "Você precisa estar logado."]);
  exit;
}

$usuario_id = $_SESSION['usuario_id'];

// Recebe os dados via POST
$cpf = $_POST['cpf'];
$data_nascimento = $_POST['data_nascimento'];
$cidade = $_POST['cidade'];
$tipo_servico = $_POST['tipo_servico'];


// Validações básicas
if (empty($cpf) || empty($data_nascimento) || empty($cidade) || empty($tipo_servico)) {
  http_response_code(400);
  echo json_encode(["status" => "erro", "message" => "Preencha todos os campos obrigatórios."]);
  exit;
}

// Valida o CPF (apenas números)
$cpf_limpo = preg_replace('/\D/', '', $cpf);
if (!preg_match("/^\d{11}$/", $cpf_limpo)) {
  http_response_code(400);
  echo json_encode(["status" => "erro", "message" => "CPF inválido."]);
  exit;
}

// Converte data para formato MySQL
$data = DateTime::createFromFormat('d/m/Y', $data_nascimento);
if (!$data) {
  http_response_code(400);
  echo json_encode(["status" => "erro", "message" => "Data de nascimento inválida."]);
  exit;
}
$data_nascimento_mysql = $data->format('Y-m-d');

// Valida cidade
$cidade = filter_var($cidade, FILTER_SANITIZE_STRING);
if (empty($cidade)) {
  http_response_code(400);
  echo json_encode(["status" => "erro", "message" => "Cidade inválida."]);
  exit;
}

// Prepara a query
$sql = "UPDATE usuarios SET cpf = ?, data_nascimento = ?, cidade = ?, tipo_servico = ? WHERE id = ?";
$stmt = $conn->prepare($sql);

if (!$stmt) {
  http_response_code(500);
  echo json_encode(["status" => "erro", "message" => "Erro na preparação da consulta SQL."]);
  exit;
}

$stmt->bind_param("ssssi", $cpf_limpo, $data_nascimento_mysql, $cidade, $tipo_servico, $usuario_id);

// Executa a query
if ($stmt->execute()) {
  echo json_encode(["status" => "sucesso", "message" => "Dados atualizados com sucesso!"]);
} else {
  http_response_code(500);
  echo json_encode(["status" => "erro", "message" => "Erro ao atualizar os dados: " . $stmt->error]);
}

$stmt->close();
$conn->close();
?>
