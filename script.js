document.addEventListener('DOMContentLoaded', () => {
  const btnAbrir = document.getElementById('btnAbrir');
  const infoEvento = document.getElementById('infoEvento');

  if (btnAbrir && infoEvento) {
    btnAbrir.addEventListener('click', () => {
      // Alterna entre mostrar u ocultar la información
      infoEvento.classList.toggle('oculto');

      // Cambia el texto del botón según el estado
      if (infoEvento.classList.contains('oculto')) {
        btnAbrir.textContent = 'Ver Detalles del Evento';
      } else {
        btnAbrir.textContent = 'Ocultar Detalles';
      }
    });
  }
});