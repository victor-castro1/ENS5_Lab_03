let contagem = 0;

const titulo = document.getElementById("titulo");

function incrementar() {
    contagem = contagem + 1;
    titulo.textContent = contagem;
}

function resetar() {
    contagem = 0;
    titulo.textContent = contagem;
}