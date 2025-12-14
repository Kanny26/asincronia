// Crear tres procesos consecutivos (por ejemplo: tomar datos → procesar datos → mostrar
// resultado), cada uno con un setTimeout, y enlazarlos mediante callbacks.
// Meta: mostrar la complejidad que aparece cuando las tareas dependen unas de otras.

// Función que simula tomar datos (por ejemplo, de un formulario o base de datos)
function tomarDatos(callback) { 
    setTimeout(() => { 
        console.log("Datos tomados"); // Se imprime cuando "los datos" ya están listos
        // Se llama al callback pasando un objeto con los datos simulados
        callback({ datos: ["barrio", "ciudad", "casa"] });
    }, 1000); // Se simula un retraso de 1 segundo
}

// Función que procesa los datos recibidos de tomarDatos
function procesarDatos(datos, callback) {
    setTimeout(() => {
        console.log("Datos procesados"); // Se imprime cuando termina el procesamiento
        let datosprocesados = []; // Creamos un arreglo para guardar los datos procesados

        // Recorremos cada elemento del arreglo y lo "procesamos" agregando un texto
        for (let i = 0; i < datos.datos.length; i++) {
            datosprocesados.push(datos.datos[i] + "(procesado)");
        }

        // Llamamos al callback pasando los datos ya procesados
        callback(datosprocesados);
    }, 1000); // Se simula un retraso de 1 segundo
}

// Función que muestra los datos procesados
function mostrar(datos, callback) {
    setTimeout(() => {
        console.log("Resultados: ", datos); // Se imprimen los resultados finales
        callback(); // Llamamos al callback final para indicar que todo terminó
    }, 1000); // Se simula un retraso de 1 segundo
}

// Encadenamiento de los callbacks (Callback Hell controlado)
tomarDatos(datos => {
    // Una vez que tomamos los datos, los procesamos
    procesarDatos(datos, resultados => {
        // Una vez procesados, los mostramos
        mostrar(resultados, () => {
            // Callback final, se indica que todo el proceso terminó
            console.log("Todo el proceso terminado");
        });
    });
});
