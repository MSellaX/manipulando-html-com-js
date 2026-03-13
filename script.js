let textoAlterado = document.getElementById("textoAlterado")
let btnMudar = document.getElementById("btnMudar")
let btnReset = document.querySelector("#btnReset");

btnMudar.addEventListener('click', () => {
    textoAlterado.textContent = "texto bem legal só que melhor"
})
btnReset.addEventListener('click', () => {
    textoAlterado.textContent = "Texto bem legal"
})