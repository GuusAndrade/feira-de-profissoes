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

async function interpretarComando(codigo) {
  if (!codigo || !codigo.trim()) {
    await digitarLinha('Nada para executar.', 'erro');
    return;
  }

  codigo = codigo.trim()
    .replace(/[\u2018\u2019\u201A\u201B]/g, "'")
    .replace(/[\u201C\u201D\u201E\u201F]/g, '"')
    .replace(/\u00A0/g, ' ')
    .replace(/[\u200B-\u200D\uFEFF]/g, '')
    ;

  console.debug('interpretando comando:', JSON.stringify(codigo));
  console.debug('charCodes:', Array.from(codigo).map(c => c.charCodeAt(0)));

  const printMatch = codigo.match(/^\s*print\s*\(\s*(?:(["'`])([\s\S]*?)\1|([^)]*?))\s*\)\s*$/i);
  if (printMatch) {
    const texto = (printMatch[2] ?? printMatch[3] ?? '').trim();
    if (texto.length === 0) {
      await digitarLinha('Erro: Nada para imprimir 😅', 'erro');
    } else {
      await digitarLinha(texto, 'sucesso');
      mensagemFinal.textContent = '🎉 Parabéns! Você executou o comando print!';
    }
    return;
  }

  if (/^[0-9\s\.\+\-\*\/\(\)]+$/.test(codigo)) {
    try {
      const resultado = eval(codigo);
      await digitarLinha(`${codigo} = ${resultado}`, 'sucesso');
    } catch {
      await digitarLinha('Erro ao calcular. Verifique a expressão.', 'erro');
    }
    return;
  }

  if (/^\s*media\s*\(/i.test(codigo)) {
    try {
      const m = codigo.match(/media\s*\(\s*([\s\S]*?)\s*\)\s*$/i);
      if (!m) throw new Error();
      const nums = m[1].split(',').map(s => parseFloat(s.trim())).filter(n => !isNaN(n));
      if (nums.length === 0) {
        await digitarLinha('Erro: Nenhum número informado!', 'erro');
      } else {
        const media = (nums.reduce((a, b) => a + b, 0) / nums.length);
        await digitarLinha(`Média = ${media.toFixed(2)}`, 'sucesso');
      }
    } catch {
      await digitarLinha('Erro de sintaxe! Use: media(7, 8, 10)', 'erro');
    }
    return;
  }

  const lc = codigo.toLowerCase();
  if (lc === 'ajuda') {
    await digitarLinha('🧠 Comandos disponíveis:', 'sistema');
    await digitarLinha('• print("texto") → imprime uma mensagem');
    await digitarLinha('• 2 + 2, 5 * 3 → faz contas matemáticas');
    await digitarLinha('• media(7, 8, 10) → calcula a média');
    await digitarLinha('• limpar → limpa o terminal');
    await digitarLinha('• ajuda → mostra esta lista');
    return;
  }
  if (lc === 'limpar') {
    limparTerminal();
    await digitarLinha('Terminal limpo 🧹', 'sistema');
    return;
  }

  await digitarLinha(`Comando "${codigo}" não reconhecido. Digite "ajuda" para ver opções.`, 'erro');
}

function executarAtual() {
  const codigo = inputEl ? inputEl.value : '';
  if (inputEl) inputEl.value = '';
  if (codigo) digitarLinha(`>>> ${codigo}`, 'prompt');
  interpretarComando(codigo);
}

if (executarBtn) {
  executarBtn.addEventListener('click', executarAtual);
}
if (inputEl) {
  inputEl.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      executarAtual();
    }
  });
}

document.addEventListener('DOMContentLoaded', async () => {
  if (!outputEl) console.warn('Elemento .output não encontrado no DOM.');
  if (!inputEl) console.warn('Elemento .input-line input não encontrado no DOM.');

  try {
    await digitarLinha('Bem vindo ao terminal! Digite "ajuda" para ver opções.', 'sistema');
  } catch (e) {
    console.warn('Não foi possível escrever mensagem inicial no terminal.', e);
  }
});
