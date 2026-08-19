const botao = document.getElementById('meu-botao');
const caixa = document.getElementById('info-box');

const fatos = [
    "O morango é a única fruta que tem as sementes do lado de fora.",
    "A batata foi o primeiro vegetal a ser cultivado no espaço (em 1995).",
    "Morangos são da mesma família das rosas.",
    "Existem mais de 4.000 tipos diferentes de batatas."
    
];

botao.addEventListener('click', () => {
    const aleatorio = Math.floor(Math.random() * fatos.length);
    caixa.innerHTML = `<p>${fatos[aleatorio]}</p>`;
});

