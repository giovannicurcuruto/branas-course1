const VALID_LENGTH = 11;

export function validateCpf(cpf: string) {
    if (!cpf) return false;
    cpf = extractDigits(cpf);
    if (cpf.length !== VALID_LENGTH) return false;
    if (allDigitsAreEqual(cpf)) return false;

    // let d1 = 0;
    // let d2 = 0;   

    // for (let nCount = 1; nCount < cpf.length - 1; nCount++) {
    //     const digito = parseInt(cpf.substring(nCount - 1, nCount));
    //     d1 = d1 + (11 - nCount) * digito;
    //     d2 = d2 + (12 - nCount) * digito;
    // }

    // let rest = (d1 % 11);

    // let dg1 = (rest < 2) ? 0 : 11 - rest;
    // d2 += 2*dg1;
    // rest = (d2 % 11);
    // let dg2 = rest < 2 ? 0 : 11 - rest;
    // let nDigVerific = cpf.substring(cpf.length - 2, cpf.length);

    const dg1 = calculateDigit(cpf, 10);
    const dg2 = calculateDigit(cpf, 11);

    return extractDigit(cpf) === `${dg1}${dg2}`;
}

function extractDigits(cpf: string) {
    return cpf.replace('.', '').replace('.', '').replace('-', '').replace(" ", "");
}

function allDigitsAreEqual(cpf: string) {
    const [firstDigit] = cpf;
    return cpf.split("").every(c => c === firstDigit);
}

function calculateDigit(cpf: string, factor: number) {
    let total = 0;
    for (const digit of cpf) {
        if (factor > 1) total += parseInt(digit) * factor--;
    }
    const rest = total % 11;
    return (rest < 2) ? 0 : 11 - rest;
}

function extractDigit(cpf: string) {
    return cpf.substring(cpf.length - 2, cpf.length);
}
