const mapa = L.map("mapa").setView([30, 90], 4);

L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png",
    {attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors', maxZoom: 19}
).addTo(mapa);

const pontosMapa = [
    {
        nome: "Nepal",
        latitude: 28.3949,
        longitude: 84.1240,
        descricao: "O país desenvolve projetos de conservação para combater a perda de habitat e a caça ilegal."
    },
    {
        nome: "Índia",
        latitude: 20.5937,
        longitude: 78.9629,
        descricao: "O panda-vermelho é considerado o animal símbolo do estado de Sikkim."
    },
    {
        nome: "Butão",
        latitude: 27.5142,
        longitude: 90.4336,
        descricao: "As florestas montanhosas e as áreas naturais protegidas do país oferecem condições favoráveis à sobrevivência e a preservação da espécie."
    },
    {
        nome: "Mianmar",
        latitude: 21.9162,
        longitude: 95.9560,
        descricao: "O panda-vermelho habita as florestas montanhosas do norte de Mianmar, onde encontra vegetação densa e bambu."
    },
    {
        nome: "China",
        latitude: 35.8617,
        longitude: 104.1954,
        descricao: "Abriga uma importante população de pandas-vermelhos, especialmente nas províncias de Sichuan e Yunnan. O país possui reservas naturais destinadas à proteção da espécie e de seu habitat."
    }
]

pontosMapa.forEach(function(pontoCard) {
    L.marker([pontoCard.latitude, pontoCard.longitude]).addTo(mapa).bindPopup(
        `<div class= "popup-mapa">
            <h3>${pontoCard.nome}</h3>
            <p>${pontoCard.descricao}</p>
        </div>`);
});



const btnVoltarTopo = document.querySelector("#voltar-topo");

if (btnVoltarTopo){

    window.addEventListener("scroll", function() {
        btnVoltarTopo.hidden = window.scrollY <= 500;
    });

    btnVoltarTopo.addEventListener("click", function() {
    window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
}


