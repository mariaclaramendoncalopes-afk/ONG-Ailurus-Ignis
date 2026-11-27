const cards = document.querySelectorAll(".container-doacao [data-tipo-ajuda]");
const grupos  = document.querySelectorAll("[data-campos]");
const formulario = document.querySelector("#formulario");
const mensagemCadastrado = document.querySelector("#mensagem-cadastrado");

const senha = document.querySelector("#senha");
const confirmarSenha = document.querySelector("#confirmar-senha");
const mensagemSenha = document.querySelector("#mensagem-senha");

const cep = document.querySelector("#cep");
const cidade = document.querySelector("#cidade");
const estado = document.querySelector("#estado");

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

senha.addEventListener("input", validarSenha);
confirmarSenha.addEventListener("input", validarSenha);

cep.addEventListener("keyup", consultarCEP);

formulario.addEventListener("submit", function(event){
    event.preventDefault();

    const nome = document.getElementById("nome").value;
    const email = document.getElementById("email").value;
    const telefone = document.getElementById("telefone").value;
    const senha = document.getElementById("senha").value;
    const termos = document.getElementById("termos").checked;

    mensagemCadastrado.textContent = `Cadastro de ${nome} validado com sucesso! `;

    window.alert(
        `Nome: ${nome}\n
Senha: ${senha}`
    );

});