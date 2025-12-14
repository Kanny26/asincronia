// Escribe una función async que utilice await para esperar una promesa y explique
// dónde ocurre la asincronía.

//se crea la funcion se le pasa el argumento exitosa para llamarlo en el if 
function descargarArchivo(exitosa){

    //se crea el constructor Promise y recibe dos parametros 
    return new Promise ((resuelta, rechazado) => {

        //el condicional si es exitosa recibe a resuelta y envia su respuesta despues de 2 segundos
        if(exitosa){
            setTimeout(()=>{
                resuelta("El archivo se descarga");
            },2000)

            //si no fue exitosa recibe a rechazado y responde despues de 3 segundos 
        }else {
            setTimeout(()=>{
                rechazado("No se descargo");
            }, 3000)
        }
    });
}


//el async permite usar await para que la funcion siempre devuelva la promesa

async function procesarDescarga() {
    console.log("Inicia la descarga...");


    try {
        //aqui empieza la asincronia, la funcion espera la promesa pero no bloquea el resto
        let descarga = await descargarArchivo(true); 
        console.log("Resultado de la descarga:", descarga);
    } catch (error) {
        console.log("Error en la descarga:", error);
    }

}

//se llama a la funcion 
procesarDescarga();

//antes del await se ejecuta este apartado y una vez finalice 
//y se compruebe si es false o true devolvera el mensaje 
console.log("esto se muestra mientras espera la descarga...")