function mostrarDeclaracao() {
  const mensagem = document.getElementById("declaracao");

  const texto = `Carol, desde que você entrou na minha vida, tudo ficou mais bonito. 
Seu sorriso ilumina meus dias, seu carinho me acalma e seu jeito me encanta.
Você é a razão do meu riso mais sincero e da minha paz mais profunda. 💖

Eu te amo mais do que palavras conseguem dizer. 
E cada momento ao seu lado só faz esse amor crescer.

Obrigado por existir e por ser você, eu te amoooo MUITO e te amarei eternamente ❤️❤️❤️❤️`;

  let i = 0;
  mensagem.textContent = ""; // Limpa antes
  mensagem.style.whiteSpace = "pre-line";
  mensagem.style.opacity = 1;

  const intervalo = setInterval(() => {
    if (i < texto.length) {
      mensagem.textContent += texto.charAt(i);
      i++;
    } else {
      clearInterval(intervalo);
    }
  }, 20); // velocidade (20ms por caractere)
}
