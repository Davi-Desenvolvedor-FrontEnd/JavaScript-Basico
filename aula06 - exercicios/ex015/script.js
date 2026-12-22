function Verificar() {
  var data = new Date()
  var ano = data.getFullYear()
  var fano = document.querySelector("input#ano")
  var res = document.getElementById("res")

  if (fano.value.length == 0 || fano.value > ano) {
    window.alert(" [ERRO]")
  } else {
    var fsex = document.getElementsByName("rad")
    var idade = ano - Number.parseInt(fano.value)
    var genero = ''
    var img = document.createElement('img')
    img.setAttribute('id', 'img')
    img.style.width = '250px'
    img.style.height = '250px'

    if(fsex[0].checked) {
        genero = 'Homem'

        if(idade > 0 && idade < 10) {
            // criança
            img.setAttribute('src', 'imagem/bebeH.jpeg')
        } else if(idade < 21) {
            // jovem
            img.setAttribute('src', 'imagem/jovemh.jpeg')
        } else if(idade < 50) {
            // adulto
            img.setAttribute('src', 'imagem/adultoH.jpg')
        } else {
            // idoso
            img.setAttribute('src', 'imagem/idoso.jpg')
        }
    } else if (fsex[1].checked) {
        genero = 'Mulher'

        if(idade > 0 && idade < 10) {
            // criança
            img.setAttribute('src', 'imagem/bebeM.jpeg')
        } else if(idade < 18) {
            // jovem
            img.setAttribute('src', 'imagem/jovemM.avif')
        } else if(idade < 50) {
            // adulto
            img.setAttribute('src', 'imagem/adultoM.jpg')
        } else {
            // idoso
            img.setAttribute('src', 'imagem/idosa.jpg')
        }
    }

    res.innerHTML = `Detectamos ${genero} com ${idade} anos`
    res.appendChild(img)

  }
}
