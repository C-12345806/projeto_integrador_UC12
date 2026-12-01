
// BOTÕES DE VOLTAR

function voltarPagina() {
    if (history.length > 1) {
        history.back();
    } else {
        window.location.href = "perfil.html";
    }
}

const backBtn = document.getElementById("backBtn");
const backBottomBtn = document.getElementById("backBottomBtn");

if (backBtn) {
    backBtn.addEventListener("click", voltarPagina);
}

if (backBottomBtn) {
    backBottomBtn.addEventListener("click", voltarPagina);
}


// IDENTIFICAR A PÁGINA SELECIONADA

const parametros = new URLSearchParams(window.location.search);
const pagina = parametros.get("pagina");

const titulo = document.getElementById("pageTitle");
const conteudo = document.getElementById("pageContent");


// CONTEÚDOS DAS PÁGINAS

const paginas = {

    historico: {
        titulo: "Histórico de visitas",

        conteudo: `
            <div class="info-card">
                <h3>Suas visitas</h3>
                <p>Aqui você poderá acompanhar o histórico dos parques que visitou.</p>
            </div>

            <div class="info-card">
                <h3>Nenhuma visita registrada</h3>
                <p>Quando você realizar uma visita, ela aparecerá nesta área.</p>
            </div>
        `
    },

    configuracoes: {
        titulo: "Configurações",

        conteudo: `
            <div class="info-card">
                <h3>Minha conta</h3>
                <p>Gerencie as informações da sua conta ParkTime.</p>
            </div>

            <div class="info-card">
                <h3>Notificações</h3>
                <p>Configure como deseja receber notificações do aplicativo.</p>
            </div>

            <div class="info-card">
                <h3>Privacidade</h3>
                <p>Consulte as opções de privacidade da sua conta.</p>
            </div>
        `
    },

    ajuda: {
        titulo: "Ajuda",

        conteudo: `
            <div class="info-card">
                <h3>Como utilizar o ParkTime?</h3>
                <p>Explore o aplicativo para encontrar informações e aproveitar melhor sua experiência.</p>
            </div>

            <div class="info-card">
                <h3>Precisa de ajuda?</h3>
                <p>Entre em contato com nossa equipe para tirar suas dúvidas.</p>
            </div>

            <div class="info-card">
                <h3>Sobre o ParkTime</h3>
                <p>O ParkTime foi desenvolvido para facilitar sua experiência durante as visitas aos parques.</p>
            </div>
        `
    }

};


// MOSTRAR A PÁGINA

if (titulo && conteudo) {

    const dados = paginas[pagina];

    if (dados) {
        titulo.textContent = dados.titulo;
        conteudo.innerHTML = dados.conteudo;
        document.title = "ParkTime | " + dados.titulo;
    } else {
        titulo.textContent = "Página não encontrada";
        conteudo.innerHTML = `
            <div class="info-card">
                <p>Não foi possível encontrar esta página.</p>
                <a href="perfil.html">Voltar ao perfil</a>
            </div>
        `;
    }

}
