function sumarRango(numeroI, numerof){
    if (numeroI === numerof) {
        return 0;
    }

    let suma = 0;
    for (let i = numeroI; i <= numerof; i++) {
        suma += i;
    }
    return suma;
   

}// codigo de prueba
console.log(sumarRango(0, 10)) // 55
console.log(sumarRango(12, 14)) // 39
console.log(sumarRango(5, 5)) // 0