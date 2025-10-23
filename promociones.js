document.getElementById("calcular").addEventListener("click", function() {
  let precio = parseFloat(document.getElementById("precio").value);
  let cantidad = parseInt(document.getElementById("cantidad").value);
  let promo = document.getElementById("promo").value;

  if (isNaN(precio) || isNaN(cantidad) || promo === "0") {
    alert("Por favor, completá todos los campos.");
    return;
  }

  let totalSinDescuento = precio * cantidad;
  let descuento = 0;
  let totalFinal = totalSinDescuento;

  if (promo === "50" && cantidad >= 2) {
    descuento = precio * 0.5;
  } else if (promo === "3x2" && cantidad >= 3) {
    descuento = precio; // uno gratis
  } else if (promo === "10" && totalSinDescuento > 30000) {
    descuento = totalSinDescuento * 0.1;
  }

  totalFinal = totalSinDescuento - descuento;

  document.getElementById("total-sin-descuento").textContent = `Total sin descuento: $${totalSinDescuento.toFixed(2)}`;
  document.getElementById("descuento").textContent = `Descuento: $${descuento.toFixed(2)}`;
  document.getElementById("total-final").textContent = `Total final: $${totalFinal.toFixed(2)}`;
});