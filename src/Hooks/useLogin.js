import { useMutation, useQueryClient } from '@tanstack/react-query'
import { login } from '../Services/AuthService' 

export function useLogin() {
    const queryClient = useQueryClient()

    return useMutation({
        //la llamada real a la API
        mutationFn: async ({ email, password }) => {
            return await login({ email, password }) // 
        },
        
        //si las credenciales son correctas y el backend nos da el token
        onSuccess: (token) => {
            queryClient.setQueryData(['authToken'], token)
        },
        
        //si el backend dice "Usuario incorrecto" o el servidor está caído
        onError: (err) => {
            console.error('Login failed:', err)
        }
    })
}