import { createContext, useState, useEffect } from 'react' 
import { useLogin } from '../Hooks/useLogin'
import { decodeToken, client as axiosClient } from '../services/AuthService'

export const AuthContext = createContext() 

export function AuthProvider({ children }) {

    const [user, setUser] = useState(null) 
    const [token, setToken] = useState(null)

    const { mutateAsync: loginMutation, isLoading, isError } = useLogin() 

    const login = async (email, password) => { 
        const response = await loginMutation({ email, password }) 
        
        const newToken = response?.token || response?.data?.token || response

        if (!newToken || typeof newToken !== 'string') {
            console.error("No se pudo obtener un token válido en string de la respuesta:", response)
            return
        }

        localStorage.setItem('authToken', newToken) 
        
        axiosClient.defaults.headers.common.Authorization = `Bearer ${newToken}` 
        setToken(newToken)

        const data = decodeToken(newToken)
        setUser({ email, ...data })
        return data 
    }

    const logout = () => { 
        localStorage.removeItem('authToken') 
        delete axiosClient.defaults.headers.common.Authorization 
        setToken(null)
        setUser(null) 
    }

    useEffect(() => {
        const stored = localStorage.getItem('authToken') 
        if (stored) {
            setToken(stored)
            axiosClient.defaults.headers.common.Authorization = `Bearer ${stored}` 
            const data = decodeToken(stored)
            setUser({ email: data.email, ...data }) 
        }
    }, [])

    return ( 
        <AuthContext.Provider
            value={{
                user,
                token,
                login,
                logout,
                loginLoading: isLoading,
                loginError: isError
            }}
        >
            {children} 
        </AuthContext.Provider> 
    )
}