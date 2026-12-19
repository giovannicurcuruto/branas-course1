import { validateCpf } from "../src/validateCpf";

test.each([
    "07983136927", 
    "87748248800",     
])("Deve validar um cpf: CPF $s", (cpf: string) => {
    //given, neste caso é passado via parametro
    const isValid = validateCpf(cpf); // when

    expect(isValid).toBe(true); // then
})

test.each([
    "974563215",
    null,
    undefined,
    "11111111111",
    "111111111ab"
])("Não deve validar um cpf: %s", (cpf: any) => {
    //given, neste caso é passado via parametro
    const isValid = validateCpf(cpf); // when

    expect(isValid).toBe(false); // then
})

