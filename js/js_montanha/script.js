
// Botão de horários
const btnHorarios = document.getElementById("btnHorarios");

btnHorarios.addEventListener("click", function() {
    alert("Em breve você poderá consultar os horários!");
});

// Botão voltar
const btnVoltar = document.getElementById("btnVoltar");

btnVoltar.addEventListener("click", function() {
    if (history.length > 1) {
        history.back();
    } else {
        window.location.href = "index_inicio.html";
    }
});
