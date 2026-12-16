import { useState, useEffect, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { RiCameraLine, RiEyeLine, RiEyeOffLine } from "@remixicon/react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import Contexto from "../context/Contexto";
import {
    leerUsuarioAPI,
    actualizarUsuarioAPI,
    borrarUsuarioAPI
} from "../services/usuariosAPIs";

function MyAccount() {
    const { token, setToken } = useContext(Contexto);
    const navigate = useNavigate();

    // Datos guardados en el servidor (respaldo por si se cancela la edición)
    const [usuarioOriginal, setUsuarioOriginal] = useState(null);

    // Campos del formulario
    const [nombre, setNombre] = useState("");
    const [apellido, setApellido] = useState("");
    const [email, setEmail] = useState("");
    const [avatar, setAvatar] = useState("");
    const [password, setPassword] = useState("");

    // Estados de interfaz
    const [editando, setEditando] = useState(false);
    const [mostrarPassword, setMostrarPassword] = useState(false);
    const [modalEliminar, setModalEliminar] = useState(false);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState("");
    const [exito, setExito] = useState("");

    useEffect(() => {
        if (!token) {
            navigate("/login");
            return;
        }

        leerUsuarioAPI(token)
            .then((datos) => {
                setUsuarioOriginal(datos);
                setNombre(datos.nombre || "");
                setApellido(datos.apellido || "");
                setEmail(datos.email || "");
                setAvatar(datos.avatar || "https://via.placeholder.com/150");
            })
            .catch((err) => setError(err.message))
            .finally(() => setCargando(false));
    }, [token, navigate]);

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

    const handleAvatarChange = (e) => {
        const archivo = e.target.files[0];
        if (!archivo) return;

        if (archivo.size > 2 * 1024 * 1024) {
            setError("La imagen supera el límite máximo de 2 MB.");
            return;
        }

        const reader = new FileReader();
        reader.onloadend = () => setAvatar(reader.result);
        reader.readAsDataURL(archivo);
    };

    const guardarCambios = async (e) => {
        e.preventDefault();
        setError("");
        setExito("");

        const datosActualizados = {
            nombre,
            apellido,
            email,
            avatar
        };

        // Solo enviamos la contraseña si el usuario escribió una nueva
        if (password.trim() !== "") {
            datosActualizados.password = password;
        }

        try {
            const idUsuario = usuarioOriginal._id || usuarioOriginal.id;
            await actualizarUsuarioAPI(idUsuario, datosActualizados, token);

            setUsuarioOriginal({ ...usuarioOriginal, ...datosActualizados });
            setPassword("");
            setMostrarPassword(false);
            setEditando(false);
            setExito("Datos actualizados correctamente.");
        } catch (err) {
            setError(err.message);
        }
    };

    const confirmarEliminacion = async () => {
        try {
            const idUsuario = usuarioOriginal._id || usuarioOriginal.id;
            await borrarUsuarioAPI(idUsuario, token);

            localStorage.removeItem("token");
            setToken("");
            navigate("/");
        } catch (err) {
            setModalEliminar(false);
            setError(err.message);
        }
    };

    return (
        <>
            <Header />
            <main className="account-page">
                <section className="account-card">
                    <h1 className="account-card__title">Datos de usuario</h1>
                    <p className="account-card__subtitle">
                        Gestiona tu información personal y la seguridad de tu cuenta.
                    </p>

                    {cargando ? (
                        <p className="account-card__loading">Cargando datos...</p>
                    ) : (
                        <form onSubmit={guardarCambios} className="account-form">
                            {/* Bloque Avatar */}
                            <div className="account-avatar">
                                <img
                                    src={avatar}
                                    alt="Avatar de usuario"
                                    className="account-avatar__img"
                                />
                                <div className="account-avatar__controls">
                                    <label
                                        className={`account-avatar__btn ${
                                            !editando ? "account-avatar__btn--disabled" : ""
                                        }`}
                                    >
                                        <RiCameraLine size={16} />
                                        <span>Cambiar avatar</span>
                                        <input
                                            type="file"
                                            accept="image/jpeg, image/png"
                                            onChange={handleAvatarChange}
                                            disabled={!editando}
                                            hidden
                                        />
                                    </label>
                                    <span className="account-avatar__hint">
                                        JPG o PNG. Máximo 2 MB.
                                    </span>
                                </div>
                            </div>

                            <hr className="account-divider" />

                            {/* Nombre y Apellido */}
                            <div className="account-row">
                                <div className="account-field">
                                    <label htmlFor="nombre">Nombre</label>
                                    <input
                                        id="nombre"
                                        type="text"
                                        value={nombre}
                                        onChange={(e) => setNombre(e.target.value)}
                                        disabled={!editando}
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
                                        disabled={!editando}
                                        required
                                    />
                                </div>
                            </div>

                            {/* Email */}
                            <div className="account-field">
                                <label htmlFor="email">Email</label>
                                <input
                                    id="email"
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    disabled={!editando}
                                    required
                                />
                            </div>

                            {/* Contraseña (solo para actualizar) */}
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
                                        onChange={(e) => setPassword(e.target.value)}
                                        disabled={!editando}
                                    />
                                    <button
                                        type="button"
                                        className="account-password__toggle"
                                        onClick={() => setMostrarPassword(!mostrarPassword)}
                                        disabled={!editando}
                                        aria-label="Mostrar u ocultar contraseña"
                                    >
                                        {mostrarPassword ? (
                                            <RiEyeOffLine size={18} />
                                        ) : (
                                            <RiEyeLine size={18} />
                                        )}
                                    </button>
                                </div>
                            </div>

                            {error && <p className="account-msg account-msg--error">{error}</p>}
                            {exito && <p className="account-msg account-msg--success">{exito}</p>}

                            {/* Botonera inferior */}
                            <div className="account-actions">
                                {!editando ? (
                                    <button
                                        type="button"
                                        className="btn-primary"
                                        onClick={activarEdicion}
                                    >
                                        Actualizar datos
                                    </button>
                                ) : (
                                    <div className="account-actions__edit-group">
                                        <button type="submit" className="btn-primary">
                                            Guardar cambios
                                        </button>
                                        <button
                                            type="button"
                                            className="btn-secondary"
                                            onClick={cancelarEdicion}
                                        >
                                            Cancelar
                                        </button>
                                    </div>
                                )}

                                <button
                                    type="button"
                                    className="btn-danger-soft"
                                    onClick={() => setModalEliminar(true)}
                                >
                                    Eliminar cuenta
                                </button>
                            </div>
                        </form>
                    )}
                </section>

                {/* Modal centrado de confirmación para eliminar cuenta */}
                {modalEliminar && (
                    <div className="modal-overlay" onClick={() => setModalEliminar(false)}>
                        <div
                            className="modal-box"
                            onClick={(e) => e.stopPropagation()}
                        >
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
                                >
                                    Cancelar
                                </button>
                                <button
                                    type="button"
                                    className="btn-danger-solid"
                                    onClick={confirmarEliminacion}
                                >
                                    Sí, eliminar cuenta
                                </button>
                            </div>
                        </div>
                    </div>
                )}
            </main>
            <Footer />
        </>
    );
}

export default MyAccount;