function formatarMoeda(valor) {
    return valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

function mostrarErro(mensagem) {
    const caixaErro = document.getElementById('caixaErro');
    caixaErro.innerText = mensagem;
    caixaErro.style.display = 'block';
    document.getElementById('caixaResultado').style.display = 'none';
}

function toggleTaxaManual() {
    const select = document.getElementById('taxaServico').value;
    const campoManual = document.getElementById('campoTaxaManual');
    campoManual.style.display = select === 'outro' ? 'block' : 'none';
}

function calcularConta() {
    document.getElementById('caixaErro').style.display = 'none';

    const valorTexto = document.getElementById('valorConta').value.replace(',', '.');
    const valorConta = parseFloat(valorTexto);

    const selectTaxa = document.getElementById('taxaServico').value;
    let taxa = 0;

    if (selectTaxa === 'outro') {
        const taxaTexto = document.getElementById('taxaManual').value.replace(',', '.');
        taxa = parseFloat(taxaTexto);
    } else {
        taxa = parseFloat(selectTaxa);
    }

    const pessoas = parseInt(document.getElementById('pessoas').value, 10);

    if (isNaN(valorConta) || valorConta <= 0) {
        mostrarErro('Digite um valor válido para a conta.');
        return;
    }

    if (isNaN(taxa) || taxa < 0) {
        mostrarErro('Digite uma porcentagem de taxa válida.');
        return;
    }

    if (isNaN(pessoas) || pessoas < 1) {
        mostrarErro('O número de pessoas deve ser pelo menos 1.');
        return;
    }

    const valorGorjeta = valorConta * (taxa / 100);
    const valorTotal = valorConta + valorGorjeta;
    const valorPorPessoa = valorTotal / pessoas;

    document.getElementById('textoGorjeta').innerText = `Taxa (${taxa}%): ${formatarMoeda(valorGorjeta)}`;
    document.getElementById('textoTotal').innerText = `Total com taxa: ${formatarMoeda(valorTotal)}`;
    document.getElementById('textoPorPessoa').innerText = `Cada pessoa paga: ${formatarMoeda(valorPorPessoa)}`;

    document.getElementById('caixaResultado').style.display = 'block';
}

function limparCampos() {
    document.getElementById('valorConta').value = '';
    document.getElementById('taxaServico').value = '10';
    document.getElementById('taxaManual').value = '';
    document.getElementById('campoTaxaManual').style.display = 'none';
    document.getElementById('pessoas').value = '2';
    document.getElementById('caixaResultado').style.display = 'none';
    document.getElementById('caixaErro').style.display = 'none';
}

function gerarTextoResumo() {
    const gorjeta = document.getElementById('textoGorjeta').innerText;
    const total = document.getElementById('textoTotal').innerText;
    const porPessoa = document.getElementById('textoPorPessoa').innerText;
    const pessoas = document.getElementById('pessoas').value;

    return `*Divisão da Conta (${pessoas} pessoas)*\n${gorjeta}\n${total}\n*${porPessoa}*`;
}

function abrirLinkExterno(url) {
    const link = document.createElement('a');
    link.href = url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}

function enviarWhatsApp() {
    const texto = encodeURIComponent(gerarTextoResumo());
    const linkWhatsApp = "https://whatsapp.com" + texto;
    abrirLinkExterno(linkWhatsApp);
}

function enviarTelegram() {
    const texto = encodeURIComponent(gerarTextoResumo());
    const urlSite = encodeURIComponent(window.location.href);
    const linkTelegram = "https://t.me" + urlSite + "&text=" + texto;
    abrirLinkExterno(linkTelegram);
}

function copiarResumo() {
    const textoFinal = gerarTextoResumo();

    if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(textoFinal).then(mostrarFeedbackCopia);
    } else {
        const areaTemp = document.createElement('textarea');
        areaTemp.value = textoFinal;
        document.body.appendChild(areaTemp);
        areaTemp.select();
        document.execCommand('copy');
        document.body.removeChild(areaTemp);
        mostrarFeedbackCopia();
    }
}

function mostrarFeedbackCopia() {
    const btn = document.getElementById('btnCopiar');
    btn.innerText = 'Copiado!';
    setTimeout(() => {
        btn.innerText = 'Copiar texto';
    }, 2000);
}

document.addEventListener('keydown', function(e) {
    if (e.key === 'Enter') {
        calcularConta();
    }
});
