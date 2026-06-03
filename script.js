const btnNao = document.getElementById('btn-nao');
const btnSim = document.getElementById('btn-sim');
const pandaGif = document.getElementById('panda-gif');
const mensagem = document.getElementById('mensagem');

// Função para o botão "Não" fugir do mouse
btnNao.addEventListener('mouseenter', () => {
    // Muda a posição para absoluta para o botão voar pela tela
    btnNao.style.position = 'absolute';
    
    // Calcula uma posição aleatória baseada no tamanho da tela
    const x = Math.random() * (window.innerWidth - btnNao.clientWidth);
    const y = Math.random() * (window.innerHeight - btnNao.clientHeight);
    
    // Aplica as novas coordenadas
    btnNao.style.left = `${x}px`;
    btnNao.style.top = `${y}px`;
});

// Função para quando ela finalmente clicar no "Sim"
btnSim.addEventListener('click', () => {
    // Troca para o GIF dos pandas se abraçando/beijando
    pandaGif.src = "https://media.tenor.com/gUiu1zyxfzYAAAAi/bear-kiss-bear-kisses.gif"; 
    
    // Muda o texto
    mensagem.innerHTML = "Eu sabia! Te amo muitão! 🥰❤️";
    
    // Esconde os botões para a tela ficar limpa
    btnNao.style.display = 'none';
    btnSim.style.display = 'none';
});