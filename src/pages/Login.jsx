import { useState,useContext } from "react"
import { Link,Navigate } from "react-router-dom"
import { loginUsuarioAPI,leerUsuarioAPI } from "../services/usuariosAPIs"
import {
    RiRecycleLine,
    RiLeafLine,
    RiShoppingBag3Line,
    RiMailLine,
    RiLockLine,
    RiEyeLine,
    RiEyeOffLine,
    RiArrowRightLine
} from "@remixicon/react"
import Header from "../components/Header"
import Footer from "../components/Footer"
import Contexto from "../context/Contexto"

function Login() {
    let { token,setToken,setAvatar } = useContext(Contexto)
    let [email,setEmail] = useState("")
    let [password,setPassword] = useState("")
    let [error,setError] = useState("")
    let [mostrarPassword,setMostrarPassword] = useState(false)
    let [cargando,setCargando] = useState(false)

    const handleSubmit = async (e) => {
        e.preventDefault()
        setError("")
        setCargando(true)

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
            setCargando(false)
        }
    }

    return token ? <Navigate to="/" /> : <>
        <Header />
        
        <main className="auth-page">
            <div className="auth-layout">
                <div className="auth-banner">
                    <span className="auth-banner__badge">
                        <RiRecycleLine size={15} aria-hidden="true" />
                        <span>Segunda mano consciente</span>
                    </span>

                    <h1 className="auth-banner__title">
                        Viste el cambio que quieres ver.
                    </h1>

                    <p className="auth-banner__desc">
                        Únete a más de 45.000 miembros que renuevan su armario, compran
                        tecnología reacondicionada y cuidan el planeta cada día.
                    </p>

                    <div className="auth-highlight">
                        <div className="auth-highlight__product">
                            <div className="auth-highlight__thumb" aria-hidden="true">
                                <RiShoppingBag3Line size={24} />
                            </div>
                            <div className="auth-highlight__info">
                                <p>Gabardina 90s Heritage</p>
                                <span>Vendido por @sofia_archive</span>
                            </div>
                            <span className="auth-highlight__price">64 €</span>
                        </div>

                        <div className="auth-highlight__impact">
                            <div className="auth-highlight__impact-row">
                                <span className="auth-highlight__impact-label">
                                    <RiLeafLine size={14} aria-hidden="true" />
                                    CO₂ Ahorrado hoy
                                </span>
                                <span className="auth-highlight__impact-value">
                                    2.418 kg
                                </span>
                            </div>
                            <div className="auth-highlight__bar" aria-hidden="true">
                                <span className="auth-highlight__bar-fill" />
                            </div>
                        </div>
                    </div>

                    <div className="auth-banner__stats">
                        <div className="auth-banner__stat">
                            <h3>0%</h3>
                            <span>Comisiones en tus primeras 3 ventas</span>
                        </div>
                        <div className="auth-banner__stat">
                            <h3>48h</h3>
                            <span>Envíos protegidos y asegurados</span>
                        </div>
                    </div>
                </div>

                <div className="auth-panel">
                    <nav className="auth-tabs" aria-label="Opciones de acceso">
                        <span className="auth-tabs__item auth-tabs__item--active">
                            Iniciar sesión
                        </span>
                        <Link to="/add-user" className="auth-tabs__item">
                            Crear cuenta
                        </Link>
                    </nav>

                    <div className="auth-panel__header">
                        <h2 className="auth-panel__title">Bienvenido de nuevo</h2>
                        <p className="auth-panel__subtitle">
                            Accede a tu armario, gestiona tus artículos en venta y descubre piezas únicas de segunda mano con impacto positivo.
                        </p>
                    </div>

                    <form className="auth-form" onSubmit={handleSubmit}>
                        <div className="auth-form__field">
                            <label htmlFor="login-email">Correo electrónico</label>
                            <div className="auth-form__input-wrap">
                                <RiMailLine
                                    size={18}
                                    className="auth-form__icon"
                                    aria-hidden="true"
                                />
                                <input
                                    id="login-email"
                                    type="email"
                                    placeholder="ejemplo@correo.com"
                                    autoComplete="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    required
                                />
                            </div>
                        </div>

                        <div className="auth-form__field">
                            <label htmlFor="login-password">Contraseña</label>
                            <div className="auth-form__input-wrap">
                                <RiLockLine
                                    size={18}
                                    className="auth-form__icon"
                                    aria-hidden="true"
                                />
                                <input
                                    id="login-password"
                                    type={mostrarPassword ? "text" : "password"}
                                    placeholder="••••••••"
                                    autoComplete="current-password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    required
                                />
                                <button
                                    type="button"
                                    className="auth-form__toggle-pass"
                                    onClick={() => setMostrarPassword(!mostrarPassword)}
                                    aria-label={
                                        mostrarPassword
                                            ? "Ocultar contraseña"
                                            : "Mostrar contraseña"
                                    }
                                >
                                    {mostrarPassword ? <RiEyeOffLine size={18} /> : <RiEyeLine size={18} />}
                                </button>
                            </div>
                        </div>

                        {error && <p className="auth-form__error">{error}</p>}

                        <button
                            type="submit"
                            className="btn-primary btn--shadow btn--full btn--lg btn--rect"
                            disabled={cargando}
                        >
                            <span>{cargando ? "Entrando..." : "Entrar en mi cuenta"}</span>
                            {!cargando && <RiArrowRightLine size={18} aria-hidden="true" />}
                        </button>
                    </form>

                    <p className="auth-panel__legal">
                        Al continuar en RECYCLE, aceptas nuestras <Link to="/terminos">Condiciones del Servicio</Link> y confirmas que has leído nuestra <Link to="/privacidad">Política de Privacidad</Link>.
                    </p>
                </div>
            </div>
        </main>
        
        <Footer />
    </>
}

export default Login