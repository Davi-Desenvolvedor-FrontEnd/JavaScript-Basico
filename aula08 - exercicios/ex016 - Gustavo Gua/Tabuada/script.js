function Tabuada () {
    var num = document.getElementById('txtn')
    var tab = document.getElementById('sectab')

    tab.innerHTML = ''
    if (num.value.length == 0) {
        window.alert("[ERRO]")
    } else {
        var n = Number(num.value)
        var c = 1
        while (c <= 10) {
            let item = document.createElement('option')
            item.text = `${n} × ${c} = ${n * c}`
            tab.appendChild(item)
            c++
        }
    }
}