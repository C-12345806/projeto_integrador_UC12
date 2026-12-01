
document.addEventListener("DOMContentLoaded", () => {

    // ELEMENTOS
    const filtros = document.querySelectorAll(".filter-btn");
    const visitas = document.querySelectorAll(".visit-card");

    const totalVisits = document.getElementById("totalVisits");
    const emptyMessage = document.getElementById("emptyMessage");

    // CONTAR VISITAS
    totalVisits.textContent = visitas.length;

    // FILTRAR VISITAS
    filtros.forEach(botao => {

        botao.addEventListener("click", () => {

            // Remover seleção anterior
            filtros.forEach(filtro => {
                filtro.classList.remove("active");
            });

            // Selecionar botão clicado
            botao.classList.add("active");

            const filtroSelecionado = botao.dataset.filter;

            let quantidadeVisivel = 0;

            // Mostrar ou esconder cartões
            visitas.forEach(visita => {

                const status = visita.dataset.status;

                if (
                    filtroSelecionado === "todas" ||
                    filtroSelecionado === status
                ) {

                    visita.style.display = "flex";
                    quantidadeVisivel++;

                } else {

                    visita.style.display = "none";

                }

            });

            // Mensagem quando não houver resultados
            if (quantidadeVisivel === 0) {
                emptyMessage.classList.add("show");
            } else {
                emptyMessage.classList.remove("show");
            }

        });

    });


    // BOTÃO VOLTAR
    const backBtn = document.getElementById("backBtn");

    backBtn.addEventListener("click", () => {

        if (history.length > 1) {
            history.back();
        } else {
            window.location.href = "perfil.html";
        }

    });

});
