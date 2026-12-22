let lista = [2, 5, 8, 3]

for (let i = 0; i < lista.length; i++) {
    console.log(`A posição ${i} tem o valor ${lista[i]}`)
}

// Forma simplificada

for (let i in lista) {
    console.log(`A posição ${i} tem o valor ${lista[i]}`)
}