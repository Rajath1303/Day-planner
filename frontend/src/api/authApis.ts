import api from "./axiosClient"
import { AuthAxiosConfig, authLoginRequest, authSignupRequest } from "./interfaces"

export const authLogin = (req: authLoginRequest)=> {
    const body = {
        identifier: req.identifier,
        password: req.password
    }
    return api.post(`auth/signin`, body, {skipAuth: true} as AuthAxiosConfig).then(res=> res.data).catch((err)=> {throw err})
}

export const authSignup = (req: authSignupRequest)=> {
    const body = {
        username: req.username,
        name: req.name,
        confirm_password: req.confirm_password,
        email: req.email,
        password: req.password
    }
    return api.post(`auth/signup`, body, {skipAuth: true} as AuthAxiosConfig).then(res=> res.data).catch((err)=> {throw err})
}