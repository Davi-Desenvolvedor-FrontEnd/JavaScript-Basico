let num = [4, 5, 8, 0, 1, 3]

num.push(9)
num.sort()
console.log(`Nosso vetor é ${num}`)
console.log(`O vetor tem ${num.length} posições`)
console.log(`O primeiro valor do vetor é ${num[0]}`)
let pos = num.indexOf(8)
if (pos == -1) {
    console.log('Valor não encontrado, tente novamente!')
} else {
    console.log(`O valor está na posição ${pos}`)
}