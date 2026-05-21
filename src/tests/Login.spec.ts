import {test,APIRequestContext,expect} from "@playwright/test"
import { AutenticacionService } from "../services/AutenticacionService"
import {usuariosValidos} from "../data/usuariosValidos.json"



test.describe('Plan De Pruebas Login', ()=>{


let request:APIRequestContext

    test('Realizar Login Exitoso', async({request})=>{
        let login = new AutenticacionService(request);

        const responseLogin = await login.iniciarSesion(usuariosValidos.username,usuariosValidos.password);

        expect(responseLogin.status()).toBe(200);

        const body = await responseLogin.json();

        expect(body.mensaje).toBe("Sesión iniciada exitosamente");


        //validacion contrato
        expect(Object.keys(body)).toHaveLength(5);
        expect(body).toMatchObject({
            exito: expect.any(Boolean),
            mensaje: expect.any(String),
            token: expect.any(String),
            username: expect.any(String),
            name: expect.any(String),
        })
})


    test('Intentar Realizar Login con user inexistente', async({request})=>{
        let login = new AutenticacionService(request);

        const responseLogin = await login.iniciarSesion('inexistene404','julian123');

        expect(responseLogin.status()).toBe(401);

        const body = await responseLogin.json();

        expect(body.mensaje).toBe("Usuario o contraseña incorrectos");
        expect(body.error).toBe("CREDENCIALES_INVALIDAS");
        expect(body.exito).toBe(false);


        //validacion contrato
        expect(Object.keys(body)).toHaveLength(3);
        expect(body).toMatchObject({
            exito: expect.any(Boolean),
            error: expect.any(String),
            mensaje: expect.any(String)
        })
})

})