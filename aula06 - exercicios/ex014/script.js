function Carregar() {
    var msg = window.document.getElementById('msg')
    var imagem = window.document.getElementById('imagem')
    var hora = new Date()
    var horaatual = hora.getHours()
    msg.innerHTML = `Agora são ${horaatual} horas`

    if(horaatual > 0 && horaatual < 12) {
        imagem.src = 'imagem/manha.png'
        window.document.body.style.background = '#fcb750'
    } else if(horaatual > 12 && horaatual <= 18) {
        imagem.src = 'imagem/tarde.png'
        window.document.body.style.background = '#435e69'
    } else {
        imagem.src = 'imagem/noite.png'
        window.document.body.style.background = '#3c304a'
    }
}