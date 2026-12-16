import { useState, useContext } from "react"
import {
    RiCloseLine,
    RiTruckLine,
    RiHandHeartLine,
    RiHistoryLine,
    RiCheckboxCircleLine,
    RiArrowDownSLine
} from "@remixicon/react"
import Images from "./Images"
import Contexto from "../context/Contexto"
import { actualizarProductoAPI } from "../services/productosAPIs"

function ModEdit({
    id,
    titulo,
    descripcion,
    precio,
    categoria,
    estado,
    imagenes,
    metodoEntrega,
    disponible,
    actualizarProducto,
    setEditando
}) {
    let { token } = useContext(Contexto)
    let [tempTitulo, setTempTitulo] = useState(titulo || "")
    let [tempDescripcion, setTempDescripcion] = useState(descripcion || "")
    let [tempPrecio, setTempPrecio] = useState(precio || 0)
    let [tempCategoria, setTempCategoria] = useState(categoria || "")
    let [tempEstado, setTempEstado] = useState(estado || "")
    let [tempImagenes, setTempImagenes] = useState(imagenes || [])
    let [tempMetodoEntrega, setTempMetodoEntrega] = useState(metodoEntrega || [])
    let [tempDisponible, setTempDisponible] = useState(Boolean(disponible))
    let [error, setError] = useState("")
    let [guardando, setGuardando] = useState(false)

    const handleMetodoEntregaChange = (opcion) => {
        if (tempMetodoEntrega.includes(opcion)) {
            setTempMetodoEntrega(tempMetodoEntrega.filter((item) => item !== opcion))
        } else {
            setTempMetodoEntrega([...tempMetodoEntrega, opcion])
        }
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        setError("")

        if (tempMetodoEntrega.length === 0) {
            setError("Debes seleccionar al menos un método de entrega.")
            return
        }

        setGuardando(true)

        actualizarProductoAPI(
            id,
            {
                titulo: tempTitulo,
                descripcion: tempDescripcion,
                precio: Number(tempPrecio),
                categoria: tempCategoria,
                estado: tempEstado,
                imagenes: tempImagenes,
                metodoEntrega: tempMetodoEntrega,
                disponible: tempDisponible
            },
            token
        )
            .then(() => {
                actualizarProducto(
                    id,
                    tempTitulo,
                    tempDescripcion,
                    Number(tempPrecio),
                    tempCategoria,
                    tempEstado,
                    tempImagenes,
                    tempMetodoEntrega,
                    tempDisponible
                )
                setEditando(false)
            })
            .catch((err) => {
                setError(err.message || "Error al actualizar el producto")
                setGuardando(false)
            })
    }

    return <>
        <div className="modal-editar">
            <form
                className="modal-editar__card"
                onSubmit={handleSubmit}
            >
                <div className="modal-editar__header">
                    <h2 className="modal-editar__title">Editar producto</h2>
                    
                    <div className="modal-editar__header-actions">
                        <label
                            className={`modal-editar__status-pill ${
                                tempDisponible
                                    ? "modal-editar__status-pill--active"
                                    : "modal-editar__status-pill--paused"
                            }`}
                        >
                            <input
                                type="checkbox"
                                checked={tempDisponible}
                                onChange={(e) => setTempDisponible(e.target.checked)}
                                hidden
                            />
                            <span className="modal-editar__status-dot" />
                            <span>
                                {tempDisponible ? "Publicación activa" : "Publicación pausada"}
                            </span>
                        </label>

                        <button
                            type="button"
                            className="modal-editar__close"
                            onClick={() => setEditando(false)}
                            aria-label="Cerrar ventana"
                        >
                            <RiCloseLine size={20} />
                        </button>
                    </div>
                </div>

                <div className="modal-editar__grid">
                    {/* Columna izquierda: Imágenes */}
                    <section className="modal-editar__panel">
                        <div className="modal-editar__panel-top">
                            <h3 className="modal-editar__panel-title">Fotografía principal</h3>
                            <span className="modal-editar__photo-count">
                                {tempImagenes.length} de 5 fotos
                            </span>
                        </div>

                        <div className="modal-editar__images-slot">
                            <Images imagenes={tempImagenes} setImagenes={setTempImagenes} />
                        </div>
                    </section>

                    {/* Columna derecha: Campos del formulario */}
                    <section className="modal-editar__panel modal-editar__fields">
                        <div className="modal-editar__field">
                            <div className="modal-editar__label-row">
                                <label htmlFor="edit-titulo">
                                    Nombre del producto <span>*</span>
                                </label>
                                <span className="modal-editar__hint">
                                    {tempTitulo.length} / 70 caracteres
                                </span>
                            </div>
                            <input
                                id="edit-titulo"
                                type="text"
                                maxLength={70}
                                placeholder="Ej. Cámara Analógica 35mm Vintage"
                                value={tempTitulo}
                                onChange={(e) => setTempTitulo(e.target.value)}
                                required
                            />
                        </div>

                        <div className="modal-editar__row">
                            <div className="modal-editar__field">
                                <label htmlFor="edit-categoria">
                                    Categoría <span>*</span>
                                </label>
                                <div className="modal-editar__select-wrap">
                                    <select
                                        id="edit-categoria"
                                        value={tempCategoria}
                                        onChange={(e) => setTempCategoria(e.target.value)}
                                        required
                                    >
                                        <option value="" disabled>
                                            Selecciona categoría
                                        </option>
                                        <option value="Moda">Moda</option>
                                        <option value="Tecnología">Tecnología</option>
                                        <option value="Hogar">Hogar</option>
                                        <option value="Deportes">Deportes</option>
                                        <option value="Otros">Otros</option>
                                    </select>
                                    <div className="modal-editar__select-wrap__arrow"><RiArrowDownSLine size={15} /></div>
                                </div>
                            </div>

                            <div className="modal-editar__field">
                                <label htmlFor="edit-estado">
                                    Estado del artículo <span>*</span>
                                </label>
                                <div className="modal-editar__select-wrap">
                                    <select
                                        id="edit-estado"
                                        value={tempEstado}
                                        onChange={(e) => setTempEstado(e.target.value)}
                                        required
                                    >
                                        <option value="" disabled>
                                            Selecciona estado
                                        </option>
                                        <option value="Nuevo">Nuevo</option>
                                        <option value="Como nuevo">Como nuevo</option>
                                        <option value="Buen estado">Buen estado</option>
                                        <option value="Aceptable">Aceptable</option>
                                    </select>
                                    <div className="modal-editar__select-wrap__arrow"><RiArrowDownSLine size={15} /></div>
                                </div>
                            </div>
                        </div>

                        <div className="modal-editar__field modal-editar__field--half">
                            <label htmlFor="edit-precio">
                                Precio de venta (€) <span>*</span>
                            </label>
                            <div className="modal-editar__price-wrap">
                                <span>€</span>
                                <input
                                    id="edit-precio"
                                    type="number"
                                    min="0"
                                    step="0.01"
                                    placeholder="0"
                                    value={tempPrecio}
                                    onChange={(e) => setTempPrecio(e.target.value)}
                                    required
                                />
                            </div>
                        </div>

                        <div className="modal-editar__field">
                            <div className="modal-editar__label-row">
                                <label htmlFor="edit-descripcion">
                                    Descripción <span>*</span>
                                </label>
                                <span className="modal-editar__hint">
                                    {tempDescripcion.length} / 600</span>
                            </div>
                            <textarea
                                id="edit-descripcion"
                                maxLength={600}
                                placeholder="Describe el estado, medidas o detalles relevantes..."
                                value={tempDescripcion}
                                onChange={(e) => setTempDescripcion(e.target.value)}
                                required
                            />
                        </div>

                        <div className="modal-editar__row">
                            <label
                                className={`modal-editar__delivery-card ${
                                    tempMetodoEntrega.includes("Envío a domicilio")
                                        ? "modal-editar__delivery-card--checked"
                                        : ""
                                }`}
                            >
                                <div className="modal-editar__delivery-info">
                                    <RiTruckLine
                                        size={20}
                                        className="modal-editar__delivery-icon"
                                    />
                                    <span>Envío a domicilio</span>
                                </div>
                                <input
                                    type="checkbox"
                                    checked={tempMetodoEntrega.includes("Envío a domicilio")}
                                    onChange={() =>
                                        handleMetodoEntregaChange("Envío a domicilio")
                                    }
                                />
                            </label>

                            <label
                                className={`modal-editar__delivery-card ${
                                    tempMetodoEntrega.includes("Entrega en persona")
                                        ? "modal-editar__delivery-card--checked"
                                        : ""
                                }`}
                            >
                                <div className="modal-editar__delivery-info">
                                    <RiHandHeartLine
                                        size={20}
                                        className="modal-editar__delivery-icon"
                                    />
                                    <span>Entrega en persona</span>
                                </div>
                                <input
                                    type="checkbox"
                                    checked={tempMetodoEntrega.includes("Entrega en persona")}
                                    onChange={() =>
                                        handleMetodoEntregaChange("Entrega en persona")
                                    }
                                />
                            </label>
                        </div>
                    </section>
                </div>

                {error && <p className="modal-editar__error">{error}</p>}

                {/* Barra inferior de acciones */}
                <div className="modal-editar__footer">
                    <p className="modal-editar__warning">
                        <RiHistoryLine size={16} />
                        <span>Los cambios no guardados se perderán si sales.</span>
                    </p>

                    <div className="modal-editar__actions">
                        <button
                            type="button"
                            className="modal-editar__btn-cancel"
                            onClick={() => setEditando(false)}
                            disabled={guardando}
                        >
                            Cancelar cambios
                        </button>
                        <button
                            type="submit"
                            className="modal-editar__btn-submit"
                            disabled={guardando}
                        >
                            <RiCheckboxCircleLine size={17} />
                            <span>
                                {guardando ? "Guardando..." : "Actualizar producto"}
                            </span>
                        </button>
                    </div>
                </div>
            </form>
        </div>
    </>
}

export default ModEdit