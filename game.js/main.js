const NumeroAlAzar = Math.floor(Math.random() * 100) + 1;
let intentos ;
while (true) {
    intentos = prompt("Ingresa tu numero del 1 al 100");    
    if (intentos == NumeroAlAzar) {
        alert("Felicidades, adivinaste el numero!");
        break;
    } else if (intentos < NumeroAlAzar) {
        alert("Frío, el numero es mayor");
    } else {
        alert("caliente, el numero es menor");
    }
}

