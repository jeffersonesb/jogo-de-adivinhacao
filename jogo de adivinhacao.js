let numeroSecreto;
let tentativas;
const maxTentativas = 10;

function iniciarJogo() {
  numeroSecreto = Math.floor(Math.random() * 100) + 1;
  tentativas = 0;
  document.getElementById("mensagem").textContent = "";
  document.getElementById("tentativas").textContent = "Tentativas restantes: " + maxTentativas;
  document.getElementById("palpite").value = "";
}

function adivinhar() {
  const palpite = Number(document.getElementById("palpite").value);
  tentativas++;

  if (isNaN(palpite) || palpite < 1 || palpite > 100) {
    document.getElementById("mensagem").textContent = "⚠️ Digite um número entre 1 e 100!";
    tentativas--; // não conta tentativa inválida
    return;
  }

  if (palpite === numeroSecreto) {
    document.getElementById("mensagem").textContent = "🎉 Acertou em " + tentativas + " tentativa(s)!";
    document.getElementById("tentativas").textContent = "";
  } else if (tentativas >= maxTentativas) {
    document.getElementById("mensagem").textContent = "😢 Você perdeu! O número era " + numeroSecreto + ".";
    document.getElementById("tentativas").textContent = "";
  } else if (palpite < numeroSecreto) {
    document.getElementById("mensagem").textContent = "O número é MAIOR que " + palpite;
    document.getElementById("tentativas").textContent = "Tentativas restantes: " + (maxTentativas - tentativas);
  } else {
    document.getElementById("mensagem").textContent = "O número é MENOR que " + palpite;
    document.getElementById("tentativas").textContent = "Tentativas restantes: " + (maxTentativas - tentativas);
  }
}

function reiniciar() {
  iniciarJogo();
}

window.onload = iniciarJogo;
