
document.addEventListener("DOMContentLoaded", () => {

    // ELEMENTOS
    const backBtn = document.getElementById("backBtn");
    const toast = document.getElementById("toast");

    const notifications = document.getElementById("notifications");
    const privacy = document.getElementById("privacy");
    const darkMode = document.getElementById("darkMode");

    // MOSTRAR AVISOS
    function mostrarAviso(mensagem) {

        toast.textContent = mensagem;
        toast.classList.add("show");

        setTimeout(() => {
            toast.classList.remove("show");
        }, 2500);

    }


    // VOLTAR
    backBtn.addEventListener("click", () => {

        if (history.length > 1) {
            history.back();
        } else {
            window.location.href = "perfil.html";
        }

    });


    // CARREGAR PREFERÊNCIAS SALVAS
    notifications.checked =
        localStorage.getItem("parkNotifications") !== "false";

    privacy.checked =
        localStorage.getItem("parkPrivacy") === "true";

    darkMode.checked =
        localStorage.getItem("parkDarkMode") === "true";


    // APLICAR TEMA
    function aplicarTema() {

        document.body.classList.toggle(
            "dark-mode",
            darkMode.checked
        );

    }

    aplicarTema();


    // NOTIFICAÇÕES
    notifications.addEventListener("change", () => {

        localStorage.setItem(
            "parkNotifications",
            notifications.checked
        );

        if (notifications.checked) {
            mostrarAviso("Notificações ativadas!");
        } else {
            mostrarAviso("Notificações desativadas!");
        }

    });


    // PRIVACIDADE
    privacy.addEventListener("change", () => {

        localStorage.setItem(
            "parkPrivacy",
            privacy.checked
        );

        if (privacy.checked) {
            mostrarAviso("Perfil privado ativado!");
        } else {
            mostrarAviso("Perfil privado desativado!");
        }

    });


    // MODO ESCURO
    darkMode.addEventListener("change", () => {

        localStorage.setItem(
            "parkDarkMode",
            darkMode.checked
        );

        aplicarTema();

        if (darkMode.checked) {
            mostrarAviso("Modo escuro ativado!");
        } else {
            mostrarAviso("Modo claro ativado!");
        }

    });


    // SOBRE O PARKTIME
    const aboutBtn = document.getElementById("aboutBtn");

    aboutBtn.addEventListener("click", () => {

        mostrarAviso("ParkTime - Aplicativo de experiências em parques. Versão 1.0");

    });


    // MINHA CONTA
    const accountCard = document.querySelector(".account-card");

    accountCard.style.cursor = "pointer";

    accountCard.addEventListener("click", () => {

        mostrarAviso("Conta de Ana Souza");

    });

});
