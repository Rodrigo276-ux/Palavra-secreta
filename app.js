const { useState, useEffect } = React;
const { motion } = window['framer-motion'];

const palavras = ["Amor","Sol","Cachorro","Computador","Praia","Chocolate","Carro","Escola","Paz","Tempo",
"Pizza","Bola","Música","Floresta","Cidade","Amizade","Luz","Montanha","Mar","Brinquedo"];

function App() {
  const [palavra, setPalavra] = useState("");
  const [mostrar, setMostrar] = useState(false);
  const [pontos, setPontos] = useState(0);
  const [tempo, setTempo] = useState(60);
  const [jogando, setJogando] = useState(false);
  const [mensagem, setMensagem] = useState("");

  const somAcerto = new Audio("acerto.mp3");
  const somTempo = new Audio("tempo.mp3");

  useEffect(() => {
    let timer;
    if (jogando && tempo > 0) {
      timer = setTimeout(() => setTempo(tempo - 1), 1000);
    } else if (tempo === 0) {
      setJogando(false);
      setMensagem("⏰ Tempo esgotado!");
      somTempo.play();
    }
    return () => clearTimeout(timer);
  }, [tempo, jogando]);

  const sortearPalavra = () => {
    const nova = palavras[Math.floor(Math.random() * palavras.length)];
    setPalavra(nova);
    setMostrar(true);
    setJogando(true);
    setTempo(60);
    setMensagem("");
  };

  const acertar = () => {
    setPontos(pontos + 10);
    setMensagem("🎉 Acertou! +10 pontos");
    somAcerto.play();
    setJogando(false);
  };

  const proximaRodada = () => {
    setMostrar(false);
    setMensagem("");
  };

  return React.createElement("div", { className: "card" },
    React.createElement("h1", null, "🎯 Palavra Secreta"),
    mostrar ?
      React.createElement(motion.p, { initial:{scale:0.8,opacity:0}, animate:{scale:1,opacity:1}, className:"word" }, palavra)
      : React.createElement("p", null, "Clique em "Sortear Palavra" para começar!"),
    jogando && React.createElement("div", null, `⏱️ Tempo restante: ${tempo}s`),
    mensagem && React.createElement("p", { style:{color:'#9ae6b4'} }, mensagem),
    !mostrar ?
      React.createElement("button", { className:"bg-green", onClick:sortearPalavra }, "Sortear Palavra") :
      jogando ?
        React.createElement("button", { className:"bg-yellow", onClick:acertar }, "Acertar") :
        React.createElement("button", { className:"bg-blue", onClick:proximaRodada }, "Próxima Rodada"),
    React.createElement("p", null, `Pontuação: ${pontos}`),
    React.createElement("p", { style:{fontSize:'12px',opacity:0.8} }, "Versão Web • 1 min por rodada • Divirta-se 🎉")
  );
}

ReactDOM.render(React.createElement(App), document.getElementById("root"));
