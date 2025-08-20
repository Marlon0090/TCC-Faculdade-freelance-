<?php
session_start();

// Verifica se o usuário está logado
if (!isset($_SESSION['usuario_id'])) {
    echo "Erro: você precisa estar logado para enviar uma avaliação.";
    exit;
}

// Conexão com o banco de dados
$host = 'localhost';
$db   = 'conecta_servico';
$user = 'root'; // ou outro usuário do seu banco
$pass = '';     // sua senha do banco, se houver
$charset = 'utf8mb4';

$dsn = "mysql:host=$host;dbname=$db;charset=$charset";
$options = [
    PDO::ATTR_ERRMODE            => PDO::ERRMODE_EXCEPTION,
    PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
];

try {
    $pdo = new PDO($dsn, $user, $pass, $options);
} catch (PDOException $e) {
    echo "Erro de conexão: " . $e->getMessage();
    exit;
}

// Recebe e valida os dados do formulário
$comentario = trim($_POST['comentario'] ?? '');
$nota = intval($_POST['nota'] ?? 0);
$usuario_id = $_SESSION['usuario_id'];

if (empty($comentario) || $nota < 1 || $nota > 5) {
    echo "Erro: comentário ou nota inválidos.";
    exit;
}

// Insere no banco
try {
    $sql = "INSERT INTO avaliacoes (usuario_id, comentario, nota) VALUES (?, ?, ?)";
    $stmt = $pdo->prepare($sql);
    $stmt->execute([$usuario_id, $comentario, $nota]);

    // Redireciona com sucesso
    header("Location: ../index.php?sucesso=1");
    exit;
} catch (PDOException $e) {
    echo "Erro ao salvar avaliação: " . $e->getMessage();
    exit;
}
?>
