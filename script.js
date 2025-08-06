class Parquimetro {

    constructor (){
        this.valorPago = 0
        this.tempoPermitido = 0
        this.troco = 0
    }

    pegarValorPago () {
        const valor = document.getElementById('valorPago')
        this.valorPago = parseFloat(valor.value)
    }

    calcularTempo () {
        if (this.valorPago < 1 || isNaN(this.valorPago)){
            window.alert ('Valor insuficiente! Depoiste um valor maior que R$1,00')
            return false
        } else if (this.valorPago >= 1 && this.valorPago < 1.65) {
            this.tempoPermitido = 30
        } else if (this.valorPago >= 1.65 && this.valorPago < 3) {
            this.tempoPermitido = 60
        } else if (this.valorPago >= 3) {
            this.tempoPermitido = 120
        }
    }

    calcularTroco () {
        if (this.tempoPermitido == 30) {
            this.troco = this.valorPago - 1
        } else if (this.tempoPermitido == 60) {
            this.troco = this.valorPago - 1.65
        } else {
            this.troco = this.valorPago - 3
        }
    }

    mostrarResultado () {
        this.resultado = document.getElementById('resultado')
        this.resultado.innerHTML = `O valor pago foi de R$${this.valorPago}, esse valor te permite estacionar por ${this.tempoPermitido} minutos.`
        if (this.troco > 0) {
            this.resultado.innerHTML += ` O seu troco é de R$${this.troco.toFixed(2)}`
        }
    }

    limpaInput () {
        const valor = document.getElementById('valorPago')
        valor.value = ''
    }

    executar () {
        this.pegarValorPago()
        if (this.calcularTempo() == false) { return }
        this.calcularTempo()
        this.calcularTroco()
        this.mostrarResultado()
        this.limpaInput()
    }
}

const parquimetro = new Parquimetro()
function acionarParquimetro () {
    parquimetro.executar()
}