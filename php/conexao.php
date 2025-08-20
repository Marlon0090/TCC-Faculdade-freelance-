<?php
$servername = "localhost";
$username = "root";
$password = "lorena";
$dbname = "conecta_servico";

// Cria a conexão
$conn = new mysqli($servername, $username, $password, $dbname);

// Verifica se deu erro
if ($conn->connect_error) {
    die("Falha na conexão: " . $conn->connect_error);
}
?>
