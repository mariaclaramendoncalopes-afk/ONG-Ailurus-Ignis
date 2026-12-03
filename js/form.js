const cards = document.querySelectorAll(".container-doacao [data-tipo-ajuda]");
const grupos  = document.querySelectorAll("[data-campos]");
const formulario = document.querySelector("#formulario");
const mensagemCadastrado = document.querySelector("#mensagem-cadastrado");

function atualizarFormulario(tipoAjuda){
    grupos.forEach(function(grupo) {
        const selecionado = grupo.dataset.campos === tipoAjuda;

        grupo.hidden = !selecionado;
        grupo.disabled = !selecionado;
    });

}

cards.forEach(function(card) {
    card.addEventListener("click", function(event){
        event.preventDefault();

        const tipoAjuda = card.dataset.tipoAjuda;

        atualizarFormulario(tipoAjuda);

        formulario.scrollIntoView({
            behavior: "smooth"
        });
    });
});



const senha = document.querySelector("#senha");
const confirmarSenha = document.querySelector("#confirmar-senha");
const mensagemSenha = document.querySelector("#mensagem-senha");

function validarSenha(){

    if (senha.value.length < 5){
        mensagemSenha.textContent = "A senha deve ter pelo menos 5 caracteres.";
        senha.setCustomValidity("A senha deve ter pelo menos 5 caracteres.");
    } else {
        senha.setCustomValidity("");
    }

    if(senha.value !== confirmarSenha.value) {
        mensagemSenha.textContent = "As senhas não coincidem!";
        confirmarSenha.setCustomValidity("As senhas não coincidem!");
    } else {
        confirmarSenha.setCustomValidity("");
        if (senha.value.length >= 5) {
            mensagemSenha.textContent = "As senhas coincidem!";
        }
    }

}

senha.addEventListener("input", validarSenha);
confirmarSenha.addEventListener("input", validarSenha);



const valorDoacao = document.querySelector("#valor-doacao");
const moeda = document.querySelector("#moeda");
const btnConverter = document.querySelector("#btn-converter");
const resultadoConversao = document.querySelector("#resultado-converter");

async function converterDoacao() {
    const valor = Number(valorDoacao.value);
    const moedaConverter = moeda.value;
    resultadoConversao.classList.remove("sucesso", "erro");

    if (!Number.isFinite(valor) || valor < 1) {
        resultadoConversao.textContent = "Erro: A doação não pode ser continuada, digite um valor válido.";

        resultadoConversao.classList.add("erro");

        return;
    }

    resultadoConversao.textContent = "Consultando cotação...";

    btnConverter.disabled = true;

    try{
        const requisicaoAPI = await fetch (
            `https://economia.awesomeapi.com.br/json/last/${moedaConverter}-BRL`
        );

        if (!requisicaoAPI.ok){
            throw new Error("Erro: não foi possível consultar a cotação.");
        }

        const respostaAPI = await requisicaoAPI.json();

        const cotacao = Number(respostaAPI[moedaConverter + "BRL"].bid);

        if (!Number.isFinite(cotacao) || cotacao <= 0){
            throw new Error("Cotação inválida.");
        }

        const valorConvertido = valor / cotacao ;

        resultadoConversao.innerHTML = `<span>Sua doação equivale a</span>
            <strong>
                ${valorConvertido.toLocaleString("pt-BR", 
                    {style: "currency", currency: moedaConverter})}
            </strong> `;
        resultadoConversao.classList.add("sucesso");


    } catch (erro) {
        resultadoConversao.textContent = "Erro: Não foi possível consultar a cotação.";

        resultadoConversao.classList.add("erro");

        console.log(erro);
        
    } finally {
        btnConverter.disabled = false;
    }
}

btnConverter.addEventListener("click", converterDoacao);

const planoApadrinhamento = document.querySelector("#plano-apadrinhamento");
const valorPlano = document.querySelector("#valor-plano");

function atualizarValorPlano(){
    const opcaoSelecionada = planoApadrinhamento.selectedOptions[0];
    const valor = opcaoSelecionada.dataset.valor;

    if (!valor) {
        valorPlano.value = "";
        return;
    }

    valorPlano.value = Number(valor).toLocaleString("pt-BR",
        { style: "currency", currency: "BRL" }
    );
}

planoApadrinhamento.addEventListener("change", atualizarValorPlano)



const cep = document.querySelector("#cep");
const cidade = document.querySelector("#cidade");
const estado = document.querySelector("#estado");

async function consultarCEP() {
    const informadoCEP = cep.value.replace(/\D/g, "");

    if(informadoCEP.length !== 8){
        cidade.value = "";
        estado.value = "";
        return;
    }

    try{
        const requisicaoAPI = await fetch(
            `https://viacep.com.br/ws/${informadoCEP}/json/`
        );

        const respostaAPI = await requisicaoAPI.json();

        if(respostaAPI.erro) {
            alert("CEP não encontrado!");
            cidade.value = "";
            estado.value = "";
            return;
        }

        cidade.value = respostaAPI.localidade;
        estado.value = respostaAPI.uf;

    } catch (erro) {
        alert("Não foi possível consultador o CEP. Tente novamente.");
        console.log(erro);
    }
}

cep.addEventListener("input", consultarCEP);



formulario.addEventListener("submit", function(event){
    event.preventDefault();

    const nome = document.getElementById("nome").value;
    const grupoAtivo = document.querySelector("[data-campos]:not([hidden])");
    const tipoAjuda = grupoAtivo.dataset.campos;
    if (tipoAjuda === "voluntariar" && (!cidade.value || !estado.value)){
        mensagemCadastrado.textContent = "Informe um CEP válido antes de continuar.";
        mensagemCadastrado.style.color = "var(--cor-vermelho)";
        return;
    }

    mensagemCadastrado.textContent = `Cadastro de ${nome} validado com sucesso! `;
    mensagemCadastrado.style.color = "var(--cor-verde-escuro)";

    formulario.reset();

    mensagemSenha.textContent = "";
    senha.setCustomValidity("");
    confirmarSenha.setCustomValidity("");
    cep.setCustomValidity("");
});