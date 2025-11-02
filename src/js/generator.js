const outputEl = document.querySelector('.output');
const inputEl = document.querySelector('.input-line input');
const executarBtn = document.querySelector('#executar') || document.querySelector('button');
const mensagemFinal = document.querySelector('#mensagemFinal') || document.createElement('div');

function limparTerminal() {
  if (outputEl) outputEl.textContent = '';
  if (mensagemFinal) mensagemFinal.textContent = '';
}

