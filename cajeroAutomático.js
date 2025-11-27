console.clear();

let prompt = require('prompt-sync')();

let saldo = Math.floor(Math.random() * 10001);
let menuInput;


function leerOpcionMenu() {

    do {
        console.log("===Menú===")
        console.log("1. Consultar Saldo.")
        console.log("2. Ingresar Dinero")
        console.log("3. Retirar Dinero")
        console.log("4. Salir")

        menuInput = Number(prompt("Introduzca el número de la opción --> "));

        return menuInput;
    } while (menuInput != 4);
}

function leerCantidadPositiva() {
    let cantidad = 0;

    while(cantidad <= 0) {
        cantidad = Number(prompt("Introduzca la cantidad que desee ingresar/retirar --> "));
        if(cantidad <= 0) {
            console.log(`No puede ingresar/retirar ${cantidad}€`);
        }
        console.clear();
    }
    return cantidad;
}

function actualizarSaldo(saldo, cantidad, menuInput) {
    
    if(menuInput == 2) {
        saldo = saldo + cantidad;
    } else if(menuInput == 3) {
        if (cantidad > saldo) {
            return false;
        } else {
            saldo = saldo - cantidad;
        }
    }

    return saldo;
}


while (menuInput != 4) {
   
    switch (leerOpcionMenu(menuInput)) {
        case 1: 
            console.log("===Ha elegido Consultar Saldo===");
            console.log(`Su saldo es de: ${saldo}€`);
            break;
        case 2:
            console.log("===Ha elegido Ingresar Dinero===");
            console.log(`Su saldo: ${saldo}€`);
            saldo = actualizarSaldo(saldo, leerCantidadPositiva(), menuInput);
            console.log(`Su saldo actual: ${saldo}€`);
            break;
        case 3:
            console.log("===Ha elegido Retirar Dinero===");
            console.log(`Su saldo: ${saldo}€`);
            saldo = actualizarSaldo(saldo, leerCantidadPositiva(), menuInput);
            if (saldo == false) {
                console.log("Saldo insuficiente.");
            } else{
                console.log(`Su saldo actual: ${saldo}€`);
            }

            break;
        default:
            console.log("¡Hasta Luego!");
    }
    
}
