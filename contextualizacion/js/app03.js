// Crea un callback que dependa del resultado de un setTimeout.


//inicia el proceso 
console.log("Inicio del proceso: ");

//se crea una funcion y dentro se la pasa una funcion 'callback' como argumento, que puede tener otro nombre
function pruebaAsincronia(callback){
    console.log("Antes del setTimeout...");

    //setTimeout, simula la espera de 2 segundos de la respuesta de la funcion callback 
    setTimeout(() => {
        let respuesta = "dentro del setTimeout, con eso finaliza";
        callback(respuesta);
    }, 2000);
}

//cuando finalice pasar todos los procesos que no estan dentro del setTimeout, se llama a la funcion callback(repuesta) y el mensaje dentro de ella
pruebaAsincronia(function(respuesta){
    console.log("la funcion callback recibida: ", respuesta);
});


//se imprime antes que el setTimeout termine su ejecucion 
console.log("despues del setTimeout")
