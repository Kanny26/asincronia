// A. Crea un ejemplo sincrónico y otro asincrónico explicando en un comentario qué
// diferencia observas.

//Sincronia  - todo se ejecuta en el orden en el que fue escrito, linea por linea 
console.log("Ejemplo sincronico");
console.log("visualizar sincronia");
console.log("Finaliza sincronia");


//Asincronia - se ejecuta lo que esta antes y despues de la funcion "setTimeout"
console.log("\n Ejemplo asincronia");

//esta se muestra cuando ya se hayan ejecutado secuencialmente las demas tareas, espera dos segundos para ejecutarse 
setTimeout(() =>{
    console.log("visualizar asincronia");
}, 2000);

console.log("Finaliza asincronia");