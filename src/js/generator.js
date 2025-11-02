const outputEl = document.querySelector('.output');
const inputEl = document.querySelector('.input-line input');
const executarBtn = document.querySelector('#executar') || document.querySelector('button');
const mensagemFinal = document.querySelector('#mensagemFinal') || document.createElement('div');

function limparTerminal() {
  if (outputEl) outputEl.textContent = '';
  if (mensagemFinal) mensagemFinal.textContent = '';
}

async function digitarLinha(texto, tipo = 'normal') {
  const linha = document.createElement('div');
  linha.className = `linha ${tipo}`;
  linha.textContent = texto;
  outputEl.appendChild(linha);
  outputEl.scrollTop = outputEl.scrollHeight;
  await new Promise(r => setTimeout(r, 60));
}

