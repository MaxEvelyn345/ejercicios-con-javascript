function numeroDeAes(texto){
    let conteo = 0;

    for (let i = 0; i < texto.length; i++) {
        if (texto[i] === "a") {
            conteo++;
        }
    }
    return conteo;
}
// cÃģdigo de prueba
console.log(numeroDeAes("abracadabra")) // 5
console.log(numeroDeAes("etinol")) // 0
console.log(numeroDeAes("")) // 0