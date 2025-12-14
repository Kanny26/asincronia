// Crea un ciclo muy grande (por ejemplo, uno que cuente hasta millones) y observa cómo afecta
// la ejecución del programa.

// Meta: evidenciar cómo una tarea pesada bloquea el hilo principal.

//inicia la operacion 
console.log("Operacion bloqueante: ");

//este ciclo for permite ejecutar la operacion bloqueante si el numero de i es muy grande como 1e8 o mas, de lo contrario se ejecuta rapido.
function operaBloqueante() {
    for(let i = 0; i < 1e8; i++){
        let paciente = { nombre: "paciente 01" + i, estado: "pendiente"};
        if(paciente.nombre.includes (" 05")){
            paciente.estado = "atendido";
        } else {
            paciente.estado = "pendiente";
        }
    }
    //una vez finalice el proceso del for se muestra el siguiente mensaje 
    return "los usuarios han sido atendidos en totalidad";
}

//llama a la funcion para que empiece la ejecucion del for
console.log(operaBloqueante());

//este solo se ejecuta cuando ya se haya finalizado por completo la funcion
console.log("finaliza operacion bloqueante")