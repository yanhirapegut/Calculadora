window.onload = function() {
    let pantalla = document.getElementById("pantalla");

    window.insertar = function(valor) {
        pantalla.value += valor;
    }

    window.limpiar = function() {
        pantalla.value = "";
    }

    window.calcular = function() {
        try {
            pantalla.value = eval(pantalla.value);
        } catch {
            pantalla.value = "Error";
        }
    }
}