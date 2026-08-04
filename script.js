
function criarCliente(nome, cpf, agencia, conta, saldoInicial) {
    return {
        nome: nome,
        cpf: cpf,
        agencia: agencia,
        conta: conta,
        saldoDaConta: saldoInicial, // Aqui aceita ponto flutuante de boa

     
        depositar: function(valor) {
            this.saldoDaConta = this.saldoDaConta + valor;
            console.log("Depósito de R$ " + valor.toFixed(2) + " realizado! Novo saldo: R$ " + this.saldoDaConta.toFixed(2));
        },

        
        sacar: function(valor) {
            if (valor > this.saldoDaConta) {
              
                console.log("Erro: Você não tem saldo suficiente para sacar R$ " + valor.toFixed(2) + ". Seu saldo é R$ " + this.saldoDaConta.toFixed(2));
            } else {
                
                this.saldoDaConta = this.saldoDaConta - valor;
                console.log("Saque de R$ " + valor.toFixed(2) + " realizado! Novo saldo: R$ " + this.saldoDaConta.toFixed(2));
            }
        }
    };
}


const cliente1 = criarCliente("João", "111.222.333-44", "0001", "12345-6", 1500.50);
const cliente2 = criarCliente("Pedro", "555.666.777-88", "0001", "98765-4", 0.00); // Começa zerado
const cliente3 = criarCliente("Ezequiel", "999.888.777-66", "0002", "44556-9", 350.75);


const listaClientes = [cliente1, cliente2, cliente3];


const nomeDigitado = "Ezequiel"; 
const busca = nomeDigitado.trim().toLowerCase();

let clienteEncontrado = null;


for (let i = 0; i < listaClientes.length; i++) {
    if (listaClientes[i].nome.toLowerCase() === busca) {
        clienteEncontrado = listaClientes[i];
        break; // Achou, então para o loop
    }
}

if (clienteEncontrado !== null) {
    console.log("=== CLIENTE ENCONTRADO ===");
    console.log("Nome: " + clienteEncontrado.nome);
    console.log("Conta: " + clienteEncontrado.conta);
    console.log("Saldo Atual: R$ " + clienteEncontrado.saldoDaConta.toFixed(2));
    console.log("------------------------");

   
    clienteEncontrado.depositar(100.00); 
    clienteEncontrado.sacar(50.00);       
    clienteEncontrado.sacar(1000.00);   

}