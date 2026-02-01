// precio base dado por la academia
let precio = 400000;
let cantidad = 0;

let precioSpan = document.querySelector(".precio-inicial");
let cantidadSpan = document.querySelector(".cantidad");
let totalSpan = document.querySelector(".valor-total");

let btnMas = document.querySelector(".btn-mas");
let btnMenos = document.querySelector(".btn-menos");

precioSpan.innerHTML = precio;
cantidadSpan.innerHTML = cantidad;
totalSpan.innerHTML = precio * cantidad;

function render() {
    cantidadSpan.innerHTML = cantidad;
    totalSpan.innerHTML = precio * cantidad;
}

btnMas.addEventListener("click", () => {
  cantidad++;
  render();
});

btnMenos.addEventListener("click", () => {
  if (cantidad > 0) {
    cantidad--;
    render();
  }
});
