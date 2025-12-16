const tela = {
    largura: 1200,
    altura: 600,
    cor: "#ADD8E6", //Essa cor deve ser a mesma do body do css
    
    desenhar(){
        ctx.fillStyle = this.cor;
        ctx.fillRect(0,30, canvas.width, canvas.height);
    }
}

