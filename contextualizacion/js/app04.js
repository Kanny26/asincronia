// Implementa una promesa que pueda fallar usando reject.

//se crea la funcion descargar archivo como argumento se envia existeArchivo
function descargarArchivo(existeArchivo){

    //aqui se pasa al constructor Promise, la que recibe dos parametros resuelto, rechazadao (resolve y reject) no son reservados pueden tener otros nombres
    return new Promise((resolve, reject) => {
        if(existeArchivo){
            resolve("el archivo se puede descargar");
        }else {
            reject("El archivo no se encuentra");
        }
    });
}

//aqui se evalua si se encontro el archivo buscado o no, si es verdadero se envia

// .then llama a la funcion que se le pasa si fue resuelta.
// .catch llama a la funcion que se le pasa si no fue resuelto.
descargarArchivo(true)
    .then(mensaje => console.log("Exito: ", mensaje))
    .catch(error => console.log("fallo: ", error));
