var buscador = document.getElementById("buscador");
var items = document.getElementsByClassName("item");

buscador.onkeyup = function() {

    var texto = buscador.value.toLowerCase();

    for (var i = 0; i < items.length; i++) {

        var contenido = items[i].textContent.toLowerCase();

        if (contenido.indexOf(texto) != -1) {
            items[i].style.display = "block";
        } else {
            items[i].style.display = "none";
        }

    }
};
