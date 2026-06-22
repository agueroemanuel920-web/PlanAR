function reservar(){

    document.getElementById("mensaje").textContent =
    "Reserva realizada correctamente";

}

function mostrarCategorias(){

    let categorias = ["Conciertos", "Ferias", "Deportes"];

    let texto = "Categorias: ";

    for(let i = 0; i < categorias.length; i++){

        texto += categorias[i];

        if(i < categorias.length - 1){
            texto += " - ";
        }

    }

    document.getElementById("listaCategorias").textContent = texto;

}