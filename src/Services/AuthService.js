import axios from 'axios'
import { jwtDecode } from 'jwt-decode' //leer los datos del token

//instancia de Axios para el Auth
export const client = axios.create({
    baseURL: 'https://localhost:7098',
    headers: {
        'Content-Type': 'application/json',
    },
})

// funcion para mandar las credenciales al backend y recibir el token
export async function login({ email, password }) {
    const { data } = await client.post('/login', {
        email,
        password    
    })
    return data.token
}

//funcion para abrir el token y leer qué información trae adentro
export function decodeToken(token) {
    return jwtDecode(token)
}