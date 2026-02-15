function numeroDeCaracteres(palabra, caracter){
    let cuenta = 0;
    for(let i = 0; i<palabra.length; i++){
        if(palabra[i] === caracter){
            cuenta++
        }
    }
    return cuenta;

}
// cÃ³digo de prueba
console.log(numeroDeCaracteres("Hola Mundo", "o")) // 2
console.log(numeroDeCaracteres("MMMMM", "m")) // 0
console.log(numeroDeCaracteres("eeee", "e")) // 4