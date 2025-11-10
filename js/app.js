function comprar() {
    let tipo = document.getElementById('tipo-ingresso').value;
    let qtd = parseInt(document.getElementById('qtd').value);

    if (isNaN(qtd) || qtd < 1) {
        alert('Informe uma quantidade válida!');
        return;
    }

    if (tipo === 'pista') {
        comprarPista(qtd);
    } else if (tipo === 'superior') {
        comprarSuperior(qtd);
    } else if (tipo === 'inferior') {
        comprarInferior(qtd);
    }
}

function comprarPista(qtd) {
    let qtdPista = parseInt(document.getElementById('qtd-pista').textContent);

    if (qtd > qtdPista) {
        alert('Impossível realizar compra: quantidade insuficiente de ingressos para pista.');
    } else {
        qtdPista -= qtd;
        document.getElementById('qtd-pista').textContent = qtdPista;
        alert('Compra de ingressos para pista realizada com sucesso!');
    }
}

function comprarSuperior(qtd) {
    let qtdSuperior = parseInt(document.getElementById('qtd-superior').textContent);

    if (qtd > qtdSuperior) {
        alert('Impossível realizar compra: quantidade insuficiente de ingressos para cadeira superior.');
    } else {
        qtdSuperior -= qtd;
        document.getElementById('qtd-superior').textContent = qtdSuperior;
        alert('Compra de ingressos para cadeira superior realizada com sucesso!');
    }
}

function comprarInferior(qtd) {
    let qtdInferior = parseInt(document.getElementById('qtd-inferior').textContent);

    if (qtd > qtdInferior) {
        alert('Impossível realizar compra: quantidade insuficiente de ingressos para cadeira inferior.');
    } else {
        qtdInferior -= qtd;
        document.getElementById('qtd-inferior').textContent = qtdInferior;
        alert('Compra de ingressos para cadeira inferior realizada com sucesso!');
    }
}
