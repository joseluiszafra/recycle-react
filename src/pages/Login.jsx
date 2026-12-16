import { useState, useContext } from "react"
import { Navigate } from "react-router-dom"
import { loginUsuarioAPI, leerUsuarioAPI } from "../services/usuariosAPIs"
import Header from "../components/Header"
import Contexto from "../context/Contexto"

function Login() {
    let { token, setToken, setAvatar } = useContext(Contexto)
    let [email, setEmail] = useState("")
    let [password, setPassword] = useState("")
    let [error, setError] = useState("")

    const handleSubmit = async (e) => {
        e.preventDefault()
        setError("")

        try {
            const { token: nuevoToken } = await loginUsuarioAPI(email, password)

            const usuario = await leerUsuarioAPI(nuevoToken)
            const avatarUsuario = usuario.avatar || ""

            localStorage.setItem("token", nuevoToken)
            localStorage.setItem("avatar", avatarUsuario)
            setAvatar(avatarUsuario)
            setToken(nuevoToken)
        } catch (err) {
            setError(err.message || "Email o contraseña incorrectos")
        }
    }

    return token ? (
        <Navigate to="/" />
    ) : (
        <>
            <Header />
            <main>
                <form onSubmit={handleSubmit}>
                    <input
                        type="email"
                        placeholder="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />
                    <input
                        type="password"
                        placeholder="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />
                    {error && <p className="error">{error}</p>}
                    <input type="submit" value="login" />
                </form>
            </main>
        </>
    )
}

export default Login