// Función que simula un proceso que puede tener éxito o fallar
// Recibe un parámetro 'exito' que controla si la promesa se cumple o se rechaza
function procesoInestable(exito) {
    return new Promise((resolve, reject) => {
        // Simulamos un retraso de 1 segundo con setTimeout
        setTimeout(() => {
            if (exito) { // Si el parámetro exito es true
                resolve("El proceso se completó exitosamente"); // La promesa se cumple
            } else { // Si el parámetro exito es false
                reject("El proceso falló"); // La promesa se rechaza
            }
        }, 1000); // 1 segundo de retraso
    });
}

// Llamamos a la promesa con exito = true
procesoInestable(true)
    .then(resultado => console.log("Éxito:", resultado)) // Si se cumple la promesa, se ejecuta este bloque
    .catch(error => console.log("Error:", error));       // Si se rechaza la promesa, se ejecuta este bloque

// Llamamos a la promesa con exito = false
procesoInestable(false)
    .then(resultado => console.log("Éxito:", resultado)) // No se ejecutará en este caso
    .catch(error => console.log("Error:", error));       // Captura el rechazo y muestra el error
