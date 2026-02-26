document.querySelector("#btn-verde")?.addEventListener("click", () => {
    console.log ("clicou no verde") 
    document.body.style.backgroundColor = "green"
})

document.querySelector("#btn-vermelho")?.addEventListener("click", () => {
    console.log ("clicou no vermelho") 
    document.body.style.backgroundColor = "red"
})

document.querySelector("#btn-sair")?.addEventListener("click", () => {
    console.log ("clicou no sair") 
    document.body.style.backgroundColor = "white"
})

    function mostrarMensagem() {
        alert("Olá, seja bem-vindo ao meu app da aula 01, Introdução ao JavaScript!")
    }