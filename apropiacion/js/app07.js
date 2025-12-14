// Función que devuelve una promesa que se resuelve después de 2 segundos
function tareaLarga() {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve("Tarea completada después de 2 segundos");
        }, 2000);
    });
}

// Función async que usa await para esperar la promesa
async function ejecutarTarea() {
    console.log("Inicio de la tarea...");

    // await pausa la ejecución de esta función hasta que la promesa se resuelva
    let resultado = await tareaLarga();

    console.log("Resultado:", resultado); // se imprime después de 2 segundos
}

// Llamamos a la función async
ejecutarTarea();

console.log("Este mensaje se muestra mientras la tarea espera..."); 
