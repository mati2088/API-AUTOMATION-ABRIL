import {APIRequestContext,APIResponse} from "@playwright/test"

export class ClienteService{
    private request:APIRequestContext;
    private baseURL:string;
    private token:string;

    constructor(request:APIRequestContext,token:string){
        this.request=request;
        this.baseURL=process.env.baseURL!
        this.token=token
    }

    async obtenerDatosCliente():Promise<APIResponse>{
        return await this.request.get(`${this.baseURL}/cliente/dashboard`,{
            headers:{
                'accept': 'application/json',
                'Authorization': `Bearer ${this.token}`
            }
        })
    }
}
