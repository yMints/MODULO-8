class Parquimetro {
    constructor(valor) {
        this.valor = valor;
    }

    calcularTempo() {
        if (this.valor < 1.00) {
            return {
                mensagem: "Valor insuficiente",
                tempo: 0,
                troco: 0
            };
        }

        let tempo = 0;
        let troco = 0;

        if (this.valor >= 3.00) {
            tempo = 120;
            troco = this.valor - 3.00;
        } else if (this.valor >= 1.75) {
            tempo = 60;
            troco = this.valor - 1.75;
        } else if (this.valor >= 1.00) {
            tempo = 30;
            troco = this.valor - 1.00;
        }

        return {
            mensagem: "",
            tempo: tempo,
            troco: troco
        };
    }
}

function calcular() {
    const valorInput = document.getElementById("valor").value;
    const valor = parseFloat(valorInput);

    const parquimetro = new Parquimetro(valor);
    const resultado = parquimetro.calcularTempo();

    const resultadoTexto = document.getElementById("resultado");

    if (resultado.mensagem) {
        resultadoTexto.innerHTML = resultado.mensagem;
    } else {
        resultadoTexto.innerHTML = `
            Tempo: ${resultado.tempo} minutos <br>
            Troco: R$ ${resultado.troco.toFixed(2)}
        `;
    }
}