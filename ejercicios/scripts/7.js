function contarRango(numero1, numero2) {
    if (numero2 - numero1 <= 1) {
        return 0;
    }
    let cuenta = 0;
    for (let i = numero1 + 1; i < numero2; i++) {
        cuenta++;
    }
    return cuenta;
}

// cÃģdigo de prueba
console.log(contarRango(1, 9)) // 7
console.log(contarRango(1332, 8743)) // 7410
console.log(contarRango(5, 6)) // 0