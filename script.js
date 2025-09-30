class Veiculo {
    constructor(marca, modelo) {
        if (new.target === Veiculo) {
            throw new Error("Não é possível instanciar 'Veiculo' diretamente — é abstrata.");
        }
        this.marca = marca;
        this.modelo = modelo;
    }

    acelerar() {
        throw new Error("Método 'acelerar' deve ser implementado na classe filha.");
    }

    info() {
        return `${this.constructor.name}: ${this.marca} ${this.modelo}`;
    }
}

class Carro extends Veiculo {
    constructor(marca, modelo, portas) {
        super(marca, modelo);
        this.portas = portas;
    }

    acelerar() {
        return `${this.info()} está acelerando — tem ${this.portas} portas.`;
    }
}

class Bicicleta extends Veiculo {
    constructor(marca, modelo, tipo) {
        super(marca, modelo);
        this.tipo = tipo; // por exemplo: 'mountain', 'estrada'
    }

    acelerar() {
        return `${this.info()} (${this.tipo}) — pedalando rápido!`;
    }
}

const carro1 = new Carro("Toyota", "Corolla", 4);
const carro2 = new Carro("Volkswagen", "Gol", 2);
const bike1 = new Bicicleta("Caloi", "Elite", "estrada");

const outputs = [
    carro1.info(),
    carro1.acelerar(),
    carro2.info(),
    carro2.acelerar(),
    bike1.info(),
    bike1.acelerar(),
    "",
    "Checagens instanceof:",
    `carro1 instanceof Carro -> ${carro1 instanceof Carro}`,
    `carro1 instanceof Veiculo -> ${carro1 instanceof Veiculo}`,
    `bike1 instanceof Bicicleta -> ${bike1 instanceof Bicicleta}`,
    `bike1 instanceof Veiculo -> ${bike1 instanceof Veiculo}`
];

console.log(outputs.join("\n"));
const outEl = document.getElementById("output");
if (outEl) outEl.textContent = outputs.join("\n");

try {
    const v = new Veiculo("X", "Y");
} catch (err) {
    console.log("Erro esperado ao instanciar Veiculo:", err.message);
}
