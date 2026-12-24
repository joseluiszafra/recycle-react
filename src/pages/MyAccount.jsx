import { useState,useEffect,useContext,useRef } from "react";
import { useNavigate } from "react-router-dom";
import { subirACloudinary } from "../services/cloudinaryAPI";
import {
    leerUsuarioAPI,
    actualizarUsuarioAPI,
    borrarUsuarioAPI
} from "../services/usuariosAPIs";
import {
    RiCameraLine,
    RiEyeLine,
    RiEyeOffLine,
    RiUserLine,
    RiDeleteBinLine,
    RiLoader4Line
} from "@remixicon/react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import Contexto from "../context/Contexto";

const REGEX_NOMBRE = /^[a-záéíóúüñ]+( [a-záéíóúüñ]+)?$/i;
const REGEX_EMAIL = /^[a-z0-9._%+-]+@(gmail|hotmail|outlook)\.com$/i;
const REGEX_PASSWORD = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{6,}$/;

function MyAccount() {
    const { token, setToken, setAvatar: setAvatarContexto } = useContext(Contexto);
    const navigate = useNavigate();
    const inputAvatarRef = useRef(null);

    const [usuarioOriginal, setUsuarioOriginal] = useState(null);

    const [nombre, setNombre] = useState("");
    const [apellido, setApellido] = useState("");
    const [email, setEmail] = useState("");
    const [avatar, setAvatar] = useState("");
    const [password, setPassword] = useState("");

    const [editando, setEditando] = useState(false);
    const [mostrarPassword, setMostrarPassword] = useState(false);
    const [modalEliminar, setModalEliminar] = useState(false);
    const [cargando, setCargando] = useState(true);
    const [subiendoAvatar, setSubiendoAvatar] = useState(false);
    const [guardando, setGuardando] = useState(false);
    const [eliminando, setEliminando] = useState(false);
    const [error, setError] = useState("");
    const [exito, setExito] = useState("");

    useEffect(() => {
        if (!token) {
            navigate("/login", { replace: true });
            return;
        }

        leerUsuarioAPI(token)
            .then((datos) => {
                const avatarServidor = datos.avatar || "";
                setUsuarioOriginal(datos);
                setNombre(datos.nombre || "");
                setApellido(datos.apellido || "");
                setEmail(datos.email || "");
                setAvatar(avatarServidor);
                localStorage.setItem("avatar", avatarServidor);
                setAvatarContexto(avatarServidor);
            })
            .catch((err) => setError(err.message || "No se pudieron cargar tus datos."))
            .finally(() => setCargando(false));
    }, [token, navigate, setAvatarContexto]);

    const activarEdicion = () => {
        setError("");
        setExito("");
        setPassword("");
        setEditando(true);
    };

    const cancelarEdicion = () => {
        if (usuarioOriginal) {
            setNombre(usuarioOriginal.nombre || "");
            setApellido(usuarioOriginal.apellido || "");
            setEmail(usuarioOriginal.email || "");
            setAvatar(usuarioOriginal.avatar || "");
        }
        setPassword("");
        setMostrarPassword(false);
        setError("");
        setEditando(false);
    };

    const handleAvatarChange = async (e) => {
        const archivo = e.target.files?.[0];
        e.target.value = "";
        if (!archivo || !editando) return;

        setError("");
        setExito("");

        if (!archivo.type.startsWith("image/")) {
            setError("Selecciona un archivo de imagen válido (JPG, PNG o WEBP).");
            return;
        }

        if (archivo.size > 5242880) {
            setError("La imagen supera el límite máximo de 5 MB.");
            return;
        }

        setSubiendoAvatar(true);

        try {
            const url = await subirACloudinary(archivo);
            setAvatar(url);
        } catch (err) {
            console.error("Error subiendo avatar:", err);
            setError("No se pudo subir la imagen del avatar. Inténtalo de nuevo.");
        } finally {
            setSubiendoAvatar(false);
        }
    };

    const guardarCambios = async (e) => {
        e.preventDefault();
        if (!usuarioOriginal || subiendoAvatar || guardando) return;

        setError("");
        setExito("");

        const nombreLimpio = nombre.trim();
        const apellidoLimpio = apellido.trim();
        const emailLimpio = email.trim();

        if (!REGEX_NOMBRE.test(nombreLimpio)) {
            setError("El nombre solo puede contener letras y un espacio opcional.");
            return;
        }

        if (!REGEX_NOMBRE.test(apellidoLimpio)) {
            setError("El apellido solo puede contener letras y un espacio opcional.");
            return;
        }

        if (!REGEX_EMAIL.test(emailLimpio)) {
            setError("El correo debe ser de gmail.com, hotmail.com u outlook.com.");
            return;
        }

        const datosActualizados = {
            nombre: nombreLimpio,
            apellido: apellidoLimpio,
            email: emailLimpio,
            avatar
        }

        if (password.trim() !== "") {
            if (!REGEX_PASSWORD.test(password)) {
                setError(
                    "La contraseña debe tener al menos 6 caracteres, una mayúscula, una minúscula y un número."
                );
                return;
            }
            datosActualizados.password = password;
        }

        setGuardando(true);

        try {
            const idUsuario = usuarioOriginal._id || usuarioOriginal.id;
            await actualizarUsuarioAPI(idUsuario, datosActualizados, token);

            setUsuarioOriginal({ ...usuarioOriginal, ...datosActualizados });
            setNombre(nombreLimpio);
            setApellido(apellidoLimpio);
            setEmail(emailLimpio);

            localStorage.setItem("avatar", avatar);
            setAvatarContexto(avatar);

            setPassword("");
            setMostrarPassword(false);
            setEditando(false);
            setExito("Datos actualizados correctamente.");
        } catch (err) {
            setError(err.message || "No se pudieron guardar los cambios.");
        } finally {
            setGuardando(false);
        }
    }

    const confirmarEliminacion = async () => {
        if (!usuarioOriginal || eliminando) return;

        setEliminando(true);

        try {
            const idUsuario = usuarioOriginal._id || usuarioOriginal.id;
            await borrarUsuarioAPI(idUsuario, token);

            localStorage.removeItem("token");
            localStorage.removeItem("avatar");
            setAvatarContexto("");
            setToken("");
            navigate("/");
        } catch (err) {
            setModalEliminar(false);
            setEliminando(false);
            setError(err.message || "No se pudo eliminar la cuenta.");
        }
    }

    return <>
        <Header />
        <main className="account-page">
            <div className="account-card">
                <h1 className="account-card__title">Datos de usuario</h1>
                <p className="account-card__subtitle">
                    Gestiona tu información personal y la seguridad de tu cuenta.
                </p>

                {cargando ? <p className="account-card__loading">Cargando datos...</p> : !usuarioOriginal ? <>
                    <div className="account-form">
                        <p className="account-msg account-msg--error">
                            {error || "No se pudieron cargar los datos de tu cuenta."}
                        </p>
                        <div className="account-actions">
                            <button
                                type="button"
                                className="btn-secondary"
                                onClick={() => navigate("/")}
                            >
                                Volver al inicio
                            </button>
                        </div>
                    </div>
                </> : <>
                    <form onSubmit={guardarCambios} className="account-form">
                        <div className="account-avatar">
                            <div className="account-avatar__frame">
                                {avatar ? <>
                                    <img
                                        src={avatar}
                                        alt="Avatar de usuario"
                                        className="account-avatar__img"
                                    />
                                </> : <RiUserLine size={30} aria-hidden="true" />}

                                {subiendoAvatar && <>
                                    <span className="account-avatar__overlay" aria-hidden="true">
                                        <RiLoader4Line size={22} className="spin" />
                                    </span>
                                </>}
                            </div>

                            <div className="account-avatar__controls">
                                <div className="account-avatar__buttons">
                                    <button
                                        type="button"
                                        className="account-avatar__btn"
                                        onClick={() => inputAvatarRef.current?.click()}
                                        disabled={!editando || subiendoAvatar || guardando}
                                    >
                                        <RiCameraLine size={16} aria-hidden="true" />
                                        <span>
                                            {subiendoAvatar
                                                ? "Subiendo..."
                                                : avatar
                                                    ? "Cambiar avatar"
                                                    : "Subir avatar"}
                                        </span>
                                    </button>

                                    {editando && avatar && !subiendoAvatar && <>
                                        <button
                                            type="button"
                                            className="account-avatar__remove"
                                            onClick={() => setAvatar("")}
                                            disabled={guardando}
                                            aria-label="Quitar avatar"
                                        >
                                            <RiDeleteBinLine size={15} aria-hidden="true" />
                                            <span>Quitar</span>
                                        </button>
                                    </>}
                                </div>

                                <span className="account-avatar__hint">
                                    JPG, PNG o WEBP. Máximo 5 MB.
                                </span>
                            </div>

                            <input
                                ref={inputAvatarRef}
                                type="file"
                                accept="image/jpeg,image/png,image/webp"
                                onChange={handleAvatarChange}
                                disabled={!editando || subiendoAvatar || guardando}
                                hidden
                            />
                        </div>

                        <div className="account-row">
                            <div className="account-field">
                                <label htmlFor="nombre">Nombre</label>
                                <input
                                    id="nombre"
                                    type="text"
                                    value={nombre}
                                    onChange={(e) => setNombre(e.target.value)}
                                    disabled={!editando || guardando}
                                    required
                                />
                            </div>

                            <div className="account-field">
                                <label htmlFor="apellido">Apellido</label>
                                <input
                                    id="apellido"
                                    type="text"
                                    value={apellido}
                                    onChange={(e) => setApellido(e.target.value)}
                                    disabled={!editando || guardando}
                                    required
                                />
                            </div>
                        </div>

                        <div className="account-field">
                            <label htmlFor="email">Email</label>
                            <input
                                id="email"
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                disabled={!editando || guardando}
                                required
                            />
                        </div>

                        <div className="account-field">
                            <label htmlFor="password">Contraseña</label>
                            <div className="account-password">
                                <input
                                    id="password"
                                    type={mostrarPassword ? "text" : "password"}
                                    value={editando ? password : "••••••••••••"}
                                    placeholder={
                                        editando
                                            ? "Nueva contraseña (dejar vacío para no cambiar)"
                                            : ""
                                    }
                                    autoComplete="new-password"
                                    onChange={(e) => setPassword(e.target.value)}
                                    disabled={!editando || guardando}
                                />
                                <button
                                    type="button"
                                    className="account-password__toggle"
                                    onClick={() => setMostrarPassword(!mostrarPassword)}
                                    disabled={!editando || guardando}
                                    aria-label={
                                        mostrarPassword
                                            ? "Ocultar contraseña"
                                            : "Mostrar contraseña"
                                    }
                                >
                                    {mostrarPassword ? <RiEyeOffLine size={18} /> : <RiEyeLine size={18} />}
                                </button>
                            </div>
                            {editando && <>
                                <span className="account-field__hint">
                                    Si la cambias: mín. 6 caracteres, una mayúscula, una minúscula y un número.
                                </span>
                            </>}
                        </div>

                        {error && <p className="account-msg account-msg--error">{error}</p>}
                        {exito && <p className="account-msg account-msg--success">{exito}</p>}

                        <div className="account-actions">
                            {!editando ? <>
                                <button
                                    type="button"
                                    className="btn-primary"
                                    onClick={activarEdicion}
                                >
                                    Actualizar datos
                                </button>
                            </> : <>
                                <div className="account-actions__edit-group">
                                    <button
                                        type="submit"
                                        className="btn-primary"
                                        disabled={guardando || subiendoAvatar}
                                    >
                                        {subiendoAvatar
                                            ? "Subiendo avatar..."
                                            : guardando
                                                ? "Guardando..."
                                                : "Guardar cambios"}
                                    </button>
                                    <button
                                        type="button"
                                        className="btn-secondary"
                                        onClick={cancelarEdicion}
                                        disabled={guardando || subiendoAvatar}
                                    >
                                        Cancelar
                                    </button>
                                </div>
                            </>}

                            <button
                                type="button"
                                className="btn-danger-soft"
                                onClick={() => setModalEliminar(true)}
                                disabled={guardando || subiendoAvatar}
                            >
                                Eliminar cuenta
                            </button>
                        </div>
                    </form>
                </>}
            </div>

            {modalEliminar && <>
                <div
                    className="modal-overlay"
                    onClick={() => !eliminando && setModalEliminar(false)}
                >
                    <div className="modal-box" onClick={(e) => e.stopPropagation()}>
                        <h2 className="modal-box__title">¿Eliminar tu cuenta?</h2>
                        <p className="modal-box__text">
                            Esta acción es permanente. Se borrarán tus datos personales y
                            todos tus productos publicados.
                        </p>
                        <div className="modal-box__actions">
                            <button
                                type="button"
                                className="btn-secondary"
                                onClick={() => setModalEliminar(false)}
                                disabled={eliminando}
                            >
                                Cancelar
                            </button>
                            <button
                                type="button"
                                className="btn-danger-solid"
                                onClick={confirmarEliminacion}
                                disabled={eliminando}
                            >
                                {eliminando ? "Eliminando..." : "Sí, eliminar cuenta"}
                            </button>
                        </div>
                    </div>
                </div>
            </>}
        </main>

        <Footer />
    </>
}

export default MyAccount