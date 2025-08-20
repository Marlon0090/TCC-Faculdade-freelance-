<?php
header("Content-Type: application/json");

$host = "localhost";
$db = "conecta_servico";
$user = "root";
$pass = "";

$conn = new mysqli($host, $user, $pass, $db);
if ($conn->connect_error) {
    http_response_code(500);
    echo json_encode(["erro" => "Erro de conexão"]);
    exit;
}

$sql = "SELECT u.nome, a.comentario, a.nota, a.data_avaliacao
        FROM avaliacoes a
        JOIN usuarios u ON a.usuario_id = u.id
        ORDER BY a.data_avaliacao DESC
        LIMIT 10";

$result = $conn->query($sql);

$comentarios = [];

while ($row = $result->fetch_assoc()) {
    $comentarios[] = [
        "nome" => $row['nome'],
        "comentario" => $row['comentario'],
        "nota" => $row['nota'],
        "data" => date("d/m/Y H:i", strtotime($row['data_avaliacao']))
    ];
}

echo json_encode($comentarios);
$conn->close();
