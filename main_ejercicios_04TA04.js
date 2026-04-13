// Ejercicio 1: Temperatura
console.log("Ejercicio 1: Temperatura");

let temperatura = 23;

if (temperatura <= 30) {
    console.log("Hace fresco");
} else if (temperatura > 30) {
    console.log("Hace calor");
} else {
    console.log("Suspenso");
}



//  Ejercicio 2: Número mayor
console.log("Ejercicio 2: Número mayor");

let a = "dsfg";
let b = 5;

if (a < b) {
    console.log("a es mayor que b");
} else if (b < a) {
    console.log("b es mayor que a");
} else if (a === b) {
    console.log("a y b son iguales");
} else {
    console.log("los valores no son válidos");
}



// Ejercicio 3: Edad y etapa de vida 
console.log("Ejercicio 3: Edad y etapa de vida ");

let edad = 65;

if (edad < 12) {
    console.log("Niño");
} else if (edad < 18) {
    console.log("Adolescente");
} else if (edad < 65) {
    console.log("Adulto");
} else {
    console.log("Senior");
}



// Ejercicio 4: Hora del día
console.log("Ejercicio 4: Hora del día");

let hora = 23;

if (hora <= 5) {
    console.log("Madrugada");
} else if (hora <= 11) {
    console.log("Mañana");
} else if (hora <= 19) {
    console.log("Tarde");
} else if (hora <= 23) {
    console.log("Noche");
} else {
    console.log("Valor no válido");
}



// Ejercicio 5: Acceso a web
console.log("Ejercicio 5: Acceso a web");
let logueado = true;
logueado ? console.log("Bienvenido") : console.log("Inicia sesión");

// Ejercicio 5: Acceso a web
console.log("Ejercicio 5: Acceso a web");
let logueado2 = false ? "Bienvenido" : "Inicia sesión";
console.log(logueado2);



// Ejercicio 6: Número mayor de 10 
console.log("Ejercicio 6: Número mayor de 10 ");
let num = 1;
num > 10 ? console.log("Mayor que 10") : console.log("Menor o igual a 10");

let mensaje = num > 10 ? "Mayor que 10" : "Menor o igual a 10";
console.log(mensaje)



// Ejercicio 7: Cajero automático
console.log("Ejercicio 7: Cajero automático");

let saldo = -10;
let retirar = 3;

if (retirar <= saldo) {
    if (retirar > 0) {
        console.log("Retiro exitoso");
    } else {
        console.log("Cantidad no válida");
    }
} else {
    console.log("Saldo insuficiente");
}



// Ejercicio 8: Acceso a curso
console.log("Ejercicio 8: Acceso a curso")

let tieneCuenta = false;
let cursoPagado = true;

if (tieneCuenta == true)
    if (cursoPagado == true)
        console.log("Acceso al curso")
    else
        console.log("Compra Curso")

else
    console.log("Regístrate")



// Ejercicio 9: Tipo de usuario 
console.log("Ejercicio 9: Tipo de usuario ");

let A = "admin";
let E = "editor";
let V = "viewer";
let D = "default";

let rol = D;
switch (rol) {
    case A:
        console.log("Control total");
        break;
    case E:
        console.log("Puede editar");
        break;
    case V:
        console.log("Solo lectura");
        break;
    case D:
        console.log("Rol desconocido");
        break;
}



// Ejercicio 10: Sistema de notas con mejora 
console.log("Ejercicio 10: Sistema de notas con mejora");

let nota = 6;
let recuperacion = true;

if (nota < 5 && recuperacion == true)
    console.log("Aprobado por recuperación")
else if (nota < 5)
    console.log("Suspenso");
else
    console.log("Aprobado")