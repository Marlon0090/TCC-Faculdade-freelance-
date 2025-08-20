document.addEventListener("DOMContentLoaded", () => {
    fetch('./php/comentarios.php')
        .then(response => response.json())
        .then(comentarios => {
            const container = document.getElementById("listaComentarios");

            if (comentarios.length === 0) {
                container.innerHTML = "<p>Nenhum comentário ainda.</p>";
                return;
            }

            comentarios.forEach(c => {
                const div = document.createElement("div");
                div.classList.add("comentario");
                div.innerHTML = `
                    <strong>${c.nome}</strong> <span>(${c.nota}★)</span><br>
                    <p>${c.comentario.replace(/\n/g, "<br>")}</p>
                    <small>${c.data}</small>
                    <hr>
                `;
                container.appendChild(div);
            });
        })
        .catch(error => {
            document.getElementById("listaComentarios").innerHTML = "<p>Erro ao carregar comentários.</p>";
            console.error("Erro:", error);
        });
});

