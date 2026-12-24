import { useState,useRef,useContext } from "react"
import { Link,Navigate,useNavigate } from "react-router-dom"
import { crearUsuarioAPI } from "../services/usuariosAPIs"
import { subirACloudinary } from "../services/cloudinaryAPI"
import {
    RiRecycleLine,
    RiShieldCheckLine,
    RiTruckLine,
    RiUserLine,
    RiMailLine,
    RiLockLine,
    RiEyeLine,
    RiEyeOffLine,
    RiCameraLine,
    RiDeleteBinLine,
    RiLoader4Line,
    RiArrowRightLine
} from "@remixicon/react"
import Header from "../components/Header"
import Footer from "../components/Footer"
import Contexto from "../context/Contexto"

const REGEX_NOMBRE = /^[a-záéíóúüñ]+( [a-záéíóúüñ]+)?$/i
const REGEX_EMAIL = /^[a-z0-9._%+-]+@(gmail|hotmail|outlook)\.com$/i
const REGEX_PASSWORD = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{6,}$/

function AddUser() {
    let { token } = useContext(Contexto)
    const navigate = useNavigate()
    const inputAvatarRef = useRef(null)

    let [nombre, setNombre] = useState("")
    let [apellido, setApellido] = useState("")
    let [email, setEmail] = useState("")
    let [password, setPassword] = useState("")
    let [avatar, setAvatar] = useState("")

    let [mostrarPassword, setMostrarPassword] = useState(false)
    let [subiendoAvatar, setSubiendoAvatar] = useState(false)
    let [enviando, setEnviando] = useState(false)
    let [error, setError] = useState("")

    const handleAvatarChange = async (e) => {
        const archivo = e.target.files?.[0]
        e.target.value = ""
        if (!archivo) return

        setError("")

        if (!archivo.type.startsWith("image/")) {
            setError("Selecciona un archivo de imagen válido (JPG, PNG o WEBP).")
            return
        }

        if (archivo.size > 5242880) {
            setError("La foto del avatar no puede superar los 5 MB.")
            return
        }

        setSubiendoAvatar(true)

        try {
            const url = await subirACloudinary(archivo)
            setAvatar(url)
        } catch (err) {
            console.error("Error subiendo avatar:", err)
            setError("No se pudo subir la imagen del avatar. Inténtalo de nuevo.")
        } finally {
            setSubiendoAvatar(false)
        }
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        setError("")

        if (subiendoAvatar) return

        const nombreLimpio = nombre.trim()
        const apellidoLimpio = apellido.trim()
        const emailLimpio = email.trim()

        if (!REGEX_NOMBRE.test(nombreLimpio)) {
            setError("El nombre solo puede contener letras y un espacio opcional.")
            return
        }

        if (!REGEX_NOMBRE.test(apellidoLimpio)) {
            setError("El apellido solo puede contener letras y un espacio opcional.")
            return
        }

        if (!REGEX_EMAIL.test(emailLimpio)) {
            setError("El correo debe ser de gmail.com, hotmail.com u outlook.com.")
            return
        }

        if (!REGEX_PASSWORD.test(password)) {
            setError(
                "La contraseña debe tener al menos 6 caracteres, una mayúscula, una minúscula y un número."
            )
            return
        }

        setEnviando(true)

        try {
            await crearUsuarioAPI({
                nombre: nombreLimpio,
                apellido: apellidoLimpio,
                email: emailLimpio,
                password,
                avatar,
                rol: "user"
            })

            navigate("/login", { replace: true })
        } catch (err) {
            setError(err.message || "No se pudo crear el usuario. Inténtalo de nuevo.")
            setEnviando(false)
        }
    }

    return token ? <Navigate to="/" /> : <>
        <Header />
        
        <main className="auth-page">
            <div className="auth-layout">
                <aside className="auth-banner">
                    <span className="auth-banner__badge">
                        <RiRecycleLine size={15} aria-hidden="true" />
                        <span>Únete a la economía circular</span>
                    </span>

                    <h1 className="auth-banner__title">
                        Empieza a dar segundas vidas hoy.
                    </h1>

                    <p className="auth-banner__desc">
                        Crea tu cuenta gratuita en menos de un minuto para comprar piezas
                        únicas y publicar lo que ya no usas.
                    </p>

                    <div className="auth-highlight auth-highlight--perks">
                        <div className="auth-perk">
                            <span className="auth-perk__icon" aria-hidden="true">
                                <RiRecycleLine size={18} />
                            </span>
                            <div> 
                                <h3>Publicación rápida</h3>
                                <span>Sube hasta 5 fotos y gestiona tu inventario</span>
                            </div>
                        </div>

                        <div className="auth-perk">
                            <span className="auth-perk__icon" aria-hidden="true">
                                <RiTruckLine size={18} />
                            </span>
                            <div>
                                <h3>Entrega flexible</h3>
                                <span>Envío a domicilio o encuentro en persona</span>
                            </div>
                        </div>

                        <div className="auth-perk">
                            <span className="auth-perk__icon" aria-hidden="true">
                                <RiShieldCheckLine size={18} />
                            </span>
                            <div>
                                <h3>Cuenta protegida</h3>
                                <span>Control total sobre tus datos y anuncios</span>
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
                </aside>

                <div className="auth-panel">
                    <nav className="auth-tabs" aria-label="Opciones de acceso">
                        <Link to="/login" className="auth-tabs__item">
                            Iniciar sesión
                        </Link>
                        <span className="auth-tabs__item auth-tabs__item--active">
                            Crear cuenta
                        </span>
                    </nav>

                    <div className="auth-panel__header">
                        <h2 className="auth-panel__title">Crea tu cuenta</h2>
                        <p className="auth-panel__subtitle">
                            Completa tus datos para comprar y vender artículos de segunda mano en RECYCLE.
                        </p>
                    </div>

                    <form className="auth-form" onSubmit={handleSubmit}>
                        <div className="auth-avatar">
                            <div className="auth-avatar__preview">
                                {avatar ? <img src={avatar} alt="Vista previa de tu avatar" /> : <RiUserLine size={28} aria-hidden="true" />}

                                {subiendoAvatar && <>
                                    <span className="auth-avatar__overlay" aria-hidden="true">
                                        <RiLoader4Line size={22} className="spin" />
                                    </span>
                                </>}
                            </div>

                            <div className="auth-avatar__controls">
                                <span className="auth-avatar__title">
                                    Foto de perfil <span className="auth-avatar__optional">(opcional)</span>
                                </span>

                                <div className="auth-avatar__buttons">
                                    <button
                                        type="button"
                                        className="auth-avatar__btn"
                                        onClick={() => inputAvatarRef.current?.click()}
                                        disabled={subiendoAvatar || enviando}
                                    >
                                        <RiCameraLine size={16} aria-hidden="true" />
                                        <span>
                                            {subiendoAvatar
                                                ? "Subiendo..."
                                                : avatar
                                                    ? "Cambiar foto"
                                                    : "Subir foto"}
                                        </span>
                                    </button>

                                    {avatar && !subiendoAvatar && <>
                                        <button
                                            type="button"
                                            className="auth-avatar__remove"
                                            onClick={() => setAvatar("")}
                                            disabled={enviando}
                                            aria-label="Quitar foto de perfil"
                                        >
                                            <RiDeleteBinLine size={15} aria-hidden="true" />
                                            <span>Quitar</span>
                                        </button>
                                    </>}
                                </div>

                                <span className="auth-avatar__hint">
                                    JPG, PNG o WEBP. Máximo 5 MB.
                                </span>
                            </div>

                            <input
                                ref={inputAvatarRef}
                                type="file"
                                accept="image/jpeg,image/png,image/webp"
                                onChange={handleAvatarChange}
                                disabled={subiendoAvatar || enviando}
                                hidden
                            />
                        </div>

                        <div className="auth-form__row">
                            <div className="auth-form__field">
                                <label htmlFor="reg-nombre">Nombre</label>
                                <div className="auth-form__input-wrap auth-form__input-wrap--simple">
                                    <RiUserLine
                                        size={18}
                                        className="auth-form__icon"
                                        aria-hidden="true"
                                    />
                                    <input
                                        id="reg-nombre"
                                        type="text"
                                        placeholder="Tu nombre"
                                        autoComplete="given-name"
                                        value={nombre}
                                        onChange={(e) => setNombre(e.target.value)}
                                        required
                                    />
                                </div>
                            </div>

                            <div className="auth-form__field">
                                <label htmlFor="reg-apellido">Apellido</label>
                                <div className="auth-form__input-wrap auth-form__input-wrap--simple">
                                    <RiUserLine
                                        size={18}
                                        className="auth-form__icon"
                                        aria-hidden="true"
                                    />
                                    <input
                                        id="reg-apellido"
                                        type="text"
                                        placeholder="Tu apellido"
                                        autoComplete="family-name"
                                        value={apellido}
                                        onChange={(e) => setApellido(e.target.value)}
                                        required
                                    />
                                </div>
                            </div>
                        </div>

                        <div className="auth-form__field">
                            <label htmlFor="reg-email">Correo electrónico</label>
                            <div className="auth-form__input-wrap auth-form__input-wrap--simple">
                                <RiMailLine
                                    size={18}
                                    className="auth-form__icon"
                                    aria-hidden="true"
                                />
                                <input
                                    id="reg-email"
                                    type="email"
                                    placeholder="ejemplo@gmail.com"
                                    autoComplete="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    required
                                />
                            </div>
                        </div>

                        <div className="auth-form__field">
                            <label htmlFor="reg-password">Contraseña</label>
                            <div className="auth-form__input-wrap">
                                <RiLockLine
                                    size={18}
                                    className="auth-form__icon"
                                    aria-hidden="true"
                                />
                                <input
                                    id="reg-password"
                                    type={mostrarPassword ? "text" : "password"}
                                    placeholder="••••••••"
                                    autoComplete="new-password"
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
                            <span className="auth-form__hint">
                                Mín. 6 caracteres, una mayúscula, una minúscula y un número.
                            </span>
                        </div>

                        {error && <p className="auth-form__error">{error}</p>}

                        <button
                            type="submit"
                            className="btn-primary btn--shadow btn--full btn--lg btn--rect"
                            disabled={enviando || subiendoAvatar}
                        >
                            <span>
                                {subiendoAvatar
                                    ? "Subiendo avatar..."
                                    : enviando
                                        ? "Creando cuenta..."
                                        : "Crear mi cuenta"}
                            </span>
                            {!enviando && !subiendoAvatar && (
                                <RiArrowRightLine size={18} aria-hidden="true" />
                            )}
                        </button>
                    </form>

                    <p className="auth-panel__legal">
                        Al registrarte en RECYCLE, aceptas nuestras <Link to="/terminos">Condiciones del Servicio</Link> y confirmas que has leído nuestra <Link to="/privacidad">Política de Privacidad</Link>.
                    </p>
                </div>
            </div>
        </main>
        
        <Footer />
    </>
}

export default AddUser