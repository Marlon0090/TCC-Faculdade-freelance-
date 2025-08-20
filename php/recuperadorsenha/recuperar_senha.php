<?php
    include("../conexao.php");

    // Importa os arquivos do PHPMailer
    require '../../phpmailer/src/PHPMailer.php';
    require '../../phpmailer/src/SMTP.php';
    require '../../phpmailer/src/Exception.php';

    use PHPMailer\PHPMailer\PHPMailer;
    use PHPMailer\PHPMailer\Exception;

    if (isset($_POST['email'])) {
        $email = $conn->escape_string($_POST['email']);
        $erros = [];

        if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
            $erros[] = "E-mail inválido.";
        }

        $sql_code = "SELECT senha FROM usuarios WHERE email = '$email'";
        $sql_query = $conn->query($sql_code) or die($conn->error);
        $dado = $sql_query->fetch_assoc();
        $total = $sql_query->num_rows;

        if ($total == 0) {
            $erros[] = "O e-mail informado não existe no banco de dados.";
        }

        if (count($erros) == 0) {
            // Gerar nova senha
            $novasenha = substr(md5(time()), 0, 8);
            $nscriptografada = password_hash($novasenha, PASSWORD_DEFAULT); // Usando password_hash

            // Enviar e-mail com PHPMailer
            $mail = new PHPMailer(true);

            try {
                // Configurações do servidor SMTP
                $mail->isSMTP();
                $mail->Host = 'smtp.gmail.com';
                $mail->SMTPAuth = true;
                $mail->Username = 'ybig9s2016@gmail.com'; // <- coloque seu e-mail aqui
                $mail->Password = 'nqxt lmln tomh xqwm'; // <- ou senha de app
                $mail->SMTPSecure = 'tls';
                $mail->Port = 587;

                // Remetente e destinatário
                $mail->setFrom('ybig9s2016@gmail.com', 'Conecta Serviço');
                $mail->addAddress($email); // destinatário: o usuário

                // Conteúdo do e-mail
                $mail->isHTML(true);
                $mail->Subject = 'Recuperação de Senha - Conecta Serviço';
                $mail->Body = "Sua nova senha é: <strong>$novasenha</strong><br><br>Lembre-se de alterá-la após o login.";

                $mail->send();

                // Atualiza a senha no banco, usando o hash gerado
                $sql_code = "UPDATE usuarios SET senha = '$nscriptografada' WHERE email = '$email'";
                $sql_query = $conn->query($sql_code) or die($conn->error);
                echo "Uma nova senha foi enviada para seu e-mail.";
            } catch (Exception $e) {
                echo "Erro ao enviar o e-mail: {$mail->ErrorInfo}";
            }
        } else {
            foreach ($erros as $erro) {
                echo "<p>$erro</p>";
            }
        }
    }
?>
