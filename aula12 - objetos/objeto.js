let amigo = {nome: 'Davi', idade: 17, peso: 96, sexo: 'M', engordou(p) {this.peso += p}}

amigo.engordou(2)
console.log(`${amigo.nome} tem ${amigo.idade} anos e pesa ${amigo.peso}kg`)