const btnVoltarTopo = document.querySelector("#voltar-topo");

window.addEventListener("scroll", function() {
    btnVoltarTopo.hidden = window.scrollY <= 500;
});

window.addEventListener("click", function() {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});