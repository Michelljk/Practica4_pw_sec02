/**
 * Función para mostrar un recordatorio de actividad en la pantalla.
 * 
 * 
 * @param {string} dia 
 * @param {string} mensaje 
 */
function mostrarActividad(dia, mensaje) {
    
    const recordatorioDiv = document.getElementById('recordatorio');

    
    const nuevoContenido = `
        <h2>Actividad para el ${dia}</h2>
        <p>${mensaje}</p>
    `;

    
    recordatorioDiv.innerHTML = nuevoContenido;
}
