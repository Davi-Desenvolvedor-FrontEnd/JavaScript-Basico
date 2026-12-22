var num = document.querySelector('input#num')
var lista = document.querySelector('select#sel')
var res = document.querySelector('div#res')
var valores = []

function isNumero (n) {
    if (Number(n) >= 1 && Number(n) <= 100) {
        return true
    } else {
        return false
    }
}

function inLista (n, l) {
    if (l.indexOf(Number(n)) != -1) {
        return true
    } else {
        return false
    }
}

function Adicionar () {
    
    if (isNumero(num.value) && !inLista(num.value, valores)) {
        valores.push(Number(num.value))
        var item = document.createElement('option')
        item.text = `Valor ${num.value} adicionado`
        lista.appendChild(item)
        res.innerHTML = ''
    } else {
        window.alert("Valor invalido ou já encontrado na lista!")
    }
    num.value = ''
    num.focus()
}

function Finalizar () {
    
    var tot = valores.length
    var maior = valores[0]
    var menor = valores[0]
    var soma = 0
    var media = 0
    for (var pos in valores) {
        soma += valores[pos]
        if (valores[pos] > maior) {
            maior = valores[pos]
        }
        if (valores[pos] < menor) {
            menor = valores[pos]
        }
    }
    media = soma / tot
    res.innerHTML = ''
    res.innerHTML += `<p>Ao todo temos ${tot} elementos na lista</p>`
    res.innerHTML += `<p>O maior valor inserido na lista é ${maior}</p>`
    res.innerHTML += `<p>O menor valor inserido na lista é ${menor}</p>`
    res.innerHTML += `<p>A soma dos valores é ${soma}</p>`
    res.innerHTML += `<p>A media dos valores é ${media}</p>`
}