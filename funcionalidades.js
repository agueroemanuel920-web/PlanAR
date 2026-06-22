const boton = document.createElement("button");
boton.textContent = "Reservar lugar";
document.body.appendChild(boton);

const mensaje = document.createElement("p");
document.body.appendChild(mensaje);

boton.addEventListener("click", function () {
    mensaje.textContent = "Reserva realizada correctamente";
});

const categorias = ["Conciertos", "Ferias", "Deportes"];

const titulo = document.createElement("h2");
titulo.textContent = "Categorías";
document.body.appendChild(titulo);

const lista = document.createElement("ul");

for (let i = 0; i < categorias.length; i++) {
    const item = document.createElement("li");
    item.textContent = categorias[i];
    lista.appendChild(item);
}

document.body.appendChild(lista);