document.addEventListener("DOMContentLoaded", function () {
    const openModalBtn = document.getElementById("openModalBtn");
    const modal = document.getElementById("myModal"); // Corrigido para usar o ID correto
    const closeBtn = modal.querySelector(".close"); // Busca o botão de fechar dentro do modal

    if (openModalBtn && modal) {
        openModalBtn.onclick = function () {
            modal.style.display = "block";
        };

        if (closeBtn) {
            closeBtn.onclick = function () {
                modal.style.display = "none";
            };
        }

        window.onclick = function (event) {
            if (event.target === modal) {
                modal.style.display = "none";
            }
        };
    } else {
        console.error("Elementos necessários não encontrados no DOM.");
    }
});