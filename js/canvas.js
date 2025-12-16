const canvas = document.getElementById('canvas');
const ctx = canvas.getContext("2d");

function setup(){
    // Define a largura e altura do canvas para corresponder ao tamanho da janela (ou de seu contêiner)
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight * 1; // Exemplo: 100% da altura da janela
}
setup();
