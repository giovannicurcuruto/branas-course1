import axios from "axios";

axios.defaults.validateStatus = () => true;

test("Deve criar uma conta", async () => {
    //given
    const input = {
        name: "John Doe",
        email: "john.doe@example.com",
        document: "97456321558",
        password: "asdQWE123"
    }
    // when
    const responseSignup = await axios.post("http://localhost:3000/signup", input);
    // then
    expect(responseSignup.status).toBe(200);

    const outputSignup = responseSignup.data;
    expect(outputSignup.accountId).toBeDefined();

    const responseGetAccount = await axios.get(`http://localhost:3000/accounts/${outputSignup.accountId}`);
    expect(responseGetAccount.status).toBe(200);

    const outputGetAccount = responseGetAccount.data;
    expect(outputGetAccount.name).toBe(input.name);
    expect(outputGetAccount.document).toBe(input.document);
    expect(outputGetAccount.email).toBe(input.email);

})

test("Deve verificar e retornar 404 - caso a conta não exista", async () => {
    const randomUUID = crypto.randomUUID();
    const responseGetAccount = await axios.get(`http://localhost:3000/accounts/${randomUUID}`);
    expect(responseGetAccount.status).toBe(404);

})

test("Verifica se tem o nome completo: nome e sobrenome"), aync() => {
    const input = {
        name: "Joaquim Abreu",
        email: "joaquim.abreu@example.com",
        document: "12345678900",
        password: "asdQWE123"
    }
}