let primeiroClique;

const num = [1, 3, 5, 7, 10]; // Array aqui

// Função para obter um elemento aleatório do array
function obterNumeroAleatorio(array) {
    
  // Gera um índice aleatório baseado no comprimento do array
  const indiceAleatorio = Math.floor(Math.random() * array.length);

  // Retorna o elemento correspondente a esse índice
  return array[indiceAleatorio];
}

function iniciarJogo(){
    const telaInicial = document.getElementsByClassName('divCobra')[0];
    telaInicial.classList.add("telaInvisivel");    
    const telaJogo = document.getElementById('divJogo');
    telaJogo.classList.remove("blur-fundo"); 
    cobra.vida=3;
    placar.nomeJogo="Jogo da Cobra", // Nome do jogo foi colocado aqui
    placar.pontuacao = 0; // Zerar pontuação aqui
    cobra.cor="green";
    cobra.velocidade= .5; // Diminuição ou aumento da velocidade aqui
    trilha.tocar("jogandoJogo")
    jogar();
    primeiroClique=true;
}

function jogar(){
    placar.desenhar();
    tela.desenhar();
    cobra.desenhar();
    cobra.mover();
    alimento.desenhar();

    if (alimento.teveColisao(cobra)){
        placar.pontuacao+=obterNumeroAleatorio(num); // chamada da função para número randon aqui
        cobra.crescer();
        cobra.velocidade++;
        trilha.tocar("cobraComeu")
        alimento = new Alimento(obterNumeroAleatorio(num));  // chamada da função para número randon aqui
    }

    if(placar.pontuacao > 50){ // if para o fim de jogo
        trilha.jogandoJogo.pause();
        trilha.jogandoJogo.currentTime=0;
        trilha.tocar("fimJogo");
        placar.nomeJogo = "Fim de Jogo"; // Escrever Fim do jogo aqui
        placar.desenhar();
        const telaInicial = document.getElementsByClassName('divCobra')[0];
        telaInicial.classList.remove("telaInvisivel");  
        telaJogo.classList.add("blur-fundo");
    }

    if (cobra.vida > 0){
        requestAnimationFrame(jogar);
    }
    else
    {
        trilha.jogandoJogo.pause();
        trilha.jogandoJogo.currentTime=0;
        trilha.tocar("fimJogo");
        placar.pontuacao = 0; // trocado aqui
        const telaInicial = document.getElementsByClassName('divCobra')[0];
        telaInicial.classList.remove("telaInvisivel");  
        const telaJogo = document.getElementById('divJogo');
        telaJogo.classList.add("blur-fundo"); 
    }
}

let trilha = new TrilhaSonora();
let alimento = new Alimento(obterNumeroAleatorio(num));
placar.desenhar();
tela.desenhar();

document.addEventListener("keydown",(evento) =>{  
    if ((evento.key== "8") && (cobra.direcao=="direita"  || cobra.direcao=="esquerda"))   cobra.direcao="cima";      
    if ((evento.key== "6") && (cobra.direcao=="cima"  || cobra.direcao=="baixo"))         cobra.direcao="direita";
    if ((evento.key== "2") && (cobra.direcao=="direita"  || cobra.direcao=="esquerda"))   cobra.direcao="baixo";
    if ((evento.key== "4") && (cobra.direcao=="cima"  || cobra.direcao=="baixo"))         cobra.direcao="esquerda";
})

document.addEventListener("click",(evento) =>{  
    if ((cobra.direcao=="direita"  || cobra.direcao=="esquerda") && (!primeiroClique)) {
        if (evento.clientY < cobra.y[0])  
           cobra.direcao="cima";
        else 
           cobra.direcao="baixo";
    }
    else{
        if (evento.clientX < cobra.x[0])  
            cobra.direcao="esquerda";
        else 
            cobra.direcao="direita";
    }
    primeiroClique=false;
})

