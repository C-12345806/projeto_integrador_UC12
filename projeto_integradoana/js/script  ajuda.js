
document.addEventListener("DOMContentLoaded", () => {

    // ELEMENTOS
    const searchInput = document.getElementById("searchInput");
    const clearSearch = document.getElementById("clearSearch");

    const categoryCards = document.querySelectorAll(".category-card");
    const faqItems = document.querySelectorAll(".faq-item");

    const noResults = document.getElementById("noResults");
    const toast = document.getElementById("toast");


    // MOSTRAR AVISO
    function mostrarAviso(mensagem) {

        toast.textContent = mensagem;
        toast.classList.add("show");

        setTimeout(() => {
            toast.classList.remove("show");
        }, 2500);

    }


    // BOTÃO VOLTAR
    document.getElementById("backBtn").addEventListener("click", () => {

        if (history.length > 1) {
            history.back();
        } else {
            window.location.href = "perfil.html";
        }

    });


    // ABRIR E FECHAR PERGUNTAS
    const perguntas = document.querySelectorAll(".faq-question");

    perguntas.forEach(pergunta => {

        pergunta.addEventListener("click", () => {

            const item = pergunta.closest(".faq-item");
            const resposta = item.querySelector(".faq-answer");

            // Fecha as outras perguntas
            faqItems.forEach(outroItem => {

                if (outroItem !== item) {

                    outroItem.classList.remove("open");

                    outroItem.querySelector(".faq-answer").style.maxHeight = null;

                }

            });

            // Abre ou fecha a pergunta clicada
            item.classList.toggle("open");

            if (item.classList.contains("open")) {

                resposta.style.maxHeight = resposta.scrollHeight + "px";

            } else {

                resposta.style.maxHeight = null;

            }

        });

    });


    // FILTRAR PERGUNTAS
    let categoriaSelecionada = "todas";

    function filtrarPerguntas() {

        const pesquisa = searchInput.value
            .toLowerCase()
            .trim();

        let quantidadeVisivel = 0;

        faqItems.forEach(item => {

            const categoria = item.dataset.category;

            const texto = item.textContent.toLowerCase();

            const correspondeCategoria =
                categoriaSelecionada === "todas" ||
                categoria === categoriaSelecionada;

            const correspondePesquisa =
                texto.includes(pesquisa);

            if (correspondeCategoria && correspondePesquisa) {

                item.style.display = "block";
                quantidadeVisivel++;

            } else {

                item.style.display = "none";
                item.classList.remove("open");
                item.querySelector(".faq-answer").style.maxHeight = null;

            }

        });

        // Mostrar mensagem se não encontrar nada
        if (quantidadeVisivel === 0) {

            noResults.classList.add("show");

        } else {

            noResults.classList.remove("show");

        }

    }


    // PESQUISA
    searchInput.addEventListener("input", () => {

        clearSearch.style.display =
            searchInput.value ? "block" : "none";

        filtrarPerguntas();

    });


    // LIMPAR PESQUISA
    clearSearch.addEventListener("click", () => {

        searchInput.value = "";

        clearSearch.style.display = "none";

        filtrarPerguntas();

        searchInput.focus();

    });


    // CATEGORIAS
    categoryCards.forEach(card => {

        card.addEventListener("click", () => {

            const categoria = card.dataset.category;

            // Clicar novamente na categoria selecionada
            // retorna para todas as perguntas
            if (categoriaSelecionada === categoria) {

                categoriaSelecionada = "todas";

                categoryCards.forEach(c => {
                    c.classList.remove("active");
                });

            } else {

                categoriaSelecionada = categoria;

                categoryCards.forEach(c => {
                    c.classList.remove("active");
                });

                card.classList.add("active");

            }

            filtrarPerguntas();

        });

    });


    // BOTÃO DE CONTATO
    document.getElementById("contactBtn").addEventListener("click", () => {

        mostrarAviso(
            "Entre em contato com a equipe responsável pelo ParkTime."
        );

    });

});
