// Convertir el ejercicio anterior en una estructura basada en Promesas con .then().
// Meta: visualizar cómo mejora la legibilidad.


// Función que simula tomar datos (por ejemplo, de un formulario o base de datos) 
function tomarDatos() {  
    // Retorna una promesa
    return new Promise((resuelta) => { 
        // setTimeout simula un retraso de 1 segundo (por ejemplo, tiempo de consulta)
        setTimeout(() => { 
            console.log("Datos tomados"); // Se imprime cuando los datos ya están listos
            // Se resuelve la promesa con los datos simulados
            resuelta({ datos: ["barrio", "ciudad", "casa"] });
        }, 1000);
    });
}

// Función que procesa los datos recibidos de tomarDatos
function procesarDatos(datos) {
    // Retorna una promesa
    return new Promise((resuelta) => { 
        setTimeout(() => { 
            console.log("Datos procesados"); // Se imprime cuando termina el procesamiento
            let datosprocesados = []; // Creamos un arreglo para guardar los datos procesados

            // Recorremos cada elemento del arreglo y lo "procesamos" agregando un texto
            for (let i = 0; i < datos.datos.length; i++) { 
                datosprocesados.push(datos.datos[i] + "(procesado)"); 
            } 

            // Resolvemos la promesa con los datos procesados
            resuelta(datosprocesados); 
        }, 1000); // Simula un retraso de 1 segundo
    }); 
} 

// Función que muestra los datos procesados 
function mostrar(datos) { 
    // Retorna una promesa
    return new Promise((resuelta) => { 
        setTimeout(() => { 
            console.log("Resultados: ", datos); // Se imprime el resultado final
            resuelta(); // Se resuelve la promesa indicando que la tarea terminó
        }, 1000); 
    }); 
} 

// Encadenamiento de las promesas con .then()
tomarDatos() 
    .then(procesarDatos) // Se ejecuta cuando tomarDatos se resuelve, recibe los datos
    .then(mostrar)        // Se ejecuta cuando procesarDatos se resuelve, recibe los datos procesados
    .then(() => {         // Se ejecuta cuando mostrar se resuelve
        console.log("Todo el proceso ha finalizado"); // Mensaje final
    });
