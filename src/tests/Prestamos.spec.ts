import {test,expect,APIRequestContext} from "@playwright/test"
import { AutenticacionService } from "../services/AutenticacionService"
import {usuariosValidos} from "../data/usuariosValidos.json"
import { ClienteService } from "../services/ClienteService";
import { PrestamosService } from "../services/PrestamosService";

test.describe('validar ALTA de prestamos',()=>{

  let token: any
test.beforeAll(async ({request})=>{
     let login = new AutenticacionService(request);

     const responseLogin = await login.iniciarSesion(usuariosValidos.username,usuariosValidos.password);
     expect(responseLogin.status()).toBe(200);
     const body = await responseLogin.json();
     expect(body.mensaje).toBe("Sesión iniciada exitosamente");
     console.log(body)
    token = body.token;
})



    test('alta prestamo en Cuenta Corriente', async ({request})=>{
       const clienteService = new ClienteService(request,token) 
       const responseCliente = await clienteService.obtenerDatosCliente();
        const bodyClientes = await responseCliente.json()
        //obtener cuenta corriente
        const obtenerCuentaCorriente = bodyClientes.data.accounts.find(
            (account: any) => account.type === 'Cuenta Corriente'
        )

        expect(obtenerCuentaCorriente,'El cliente no posee cuenta corriente')
        const idCuentaCorriente = obtenerCuentaCorriente.id;
        const cuentaBalance = obtenerCuentaCorriente.balance;

        const prestamosService = new PrestamosService(request,token);
        const responsePrestamos = await prestamosService.altaPrestamo(idCuentaCorriente,12,5000)
        expect(responsePrestamos.status()).toBe(200)

        const bodyPrestamo = await responsePrestamos.json()

        //validar el contrato
        expect(bodyPrestamo.exito).toBe(true)
        expect(bodyPrestamo.mensaje).toBe("Préstamo acreditado exitosamente")
        expect(bodyPrestamo.error).toBeNull()

        expect(bodyPrestamo.prestamo).toHaveProperty('id')
        expect(bodyPrestamo.prestamo).toHaveProperty('amount')
        expect(bodyPrestamo.prestamo).toHaveProperty('installments')
        expect(bodyPrestamo.prestamo).toHaveProperty('installmentAmount')
        expect(bodyPrestamo.prestamo).toHaveProperty('totalToPay')
        expect(bodyPrestamo.prestamo).toHaveProperty('startDate')
        expect(bodyPrestamo.prestamo).toHaveProperty('status')
        expect(bodyPrestamo.prestamo).toHaveProperty('cuenta_destino')

        expect(typeof bodyPrestamo.prestamo.id).toBe('string')
        expect(typeof bodyPrestamo.prestamo.amount).toBe('number')
        expect(typeof bodyPrestamo.prestamo.installments).toBe('number')
        expect(typeof bodyPrestamo.prestamo.installmentAmount).toBe('number')
        expect(typeof bodyPrestamo.prestamo.totalToPay).toBe('number')
        expect(typeof bodyPrestamo.prestamo.startDate).toBe('string')
        expect(typeof bodyPrestamo.prestamo.status).toBe('string')
        expect(typeof bodyPrestamo.prestamo.cuenta_destino).toBe('string')

        //validar que el prestamo se sumó al balance de la cuenta
        const responseClienteActualizado = await clienteService.obtenerDatosCliente();
        const bodyClienteActualizado = await responseClienteActualizado.json()
        const cuentaActualizada = bodyClienteActualizado.data.accounts.find(
            (account: any) => account.type === 'Cuenta Corriente'
        )
        expect(cuentaActualizada.balance).toBe(cuentaBalance + bodyPrestamo.prestamo.amount)

    })

})