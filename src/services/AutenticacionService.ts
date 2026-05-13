//configurar URL 
//agregar los metodos de ese servicios
//agregar headers. etc

import {APIRequestContext,APIResponse} from "@playwright/test"

export class AutenticacionService{
    private request:APIRequestContext;
    private baseURL:string;

    constructor(request:APIRequestContext){
        this.request=request;
        this.baseURL="https://homebanking-demo.onrender.com"
    }

    async iniciarSesion(username:string,password:string):Promise<APIResponse>{
        return await this.request.post(`${this.baseURL}/auth/login`,{
            headers:{
                'accept': 'application/json',
                'Content-Type': 'application/json'
            },
            data:{
                username,
                password,
            }
        })
    }
}
