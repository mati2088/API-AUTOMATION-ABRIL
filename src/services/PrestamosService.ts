import { APIRequestContext, APIResponse } from "@playwright/test";


export class PrestamosService{

    private request:APIRequestContext;
    private baseURL:string;
    private token:string;
    
    constructor(request:APIRequestContext,token:string){
        this.request=request;
        this.baseURL=process.env.baseURL!
        this.token=token

    }


    async altaPrestamo(cuenta_destino:string,cuotas:number,monto:number):Promise<APIResponse>{
        return this.request.post(`${this.baseURL}/prestamos/`,{
            headers:{
                'accept': 'application/json',
                'Authorization': `Bearer ${this.token}`
            },
            data:{
                cuenta_destino,
                cuotas,
                monto
            }
        })
    }

     async obtenerPrestamos():Promise<APIResponse>{
        return this.request.get(`${this.baseURL}/prestamos/`,{
            headers:{
                'accept': 'application/json',
                'Authorization': `Bearer ${this.token}`
            }
        })
    }

}