import { useState,useContext } from "react"
import { actualizarProductoAPI } from "../services/productosAPIs"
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
    let [tempTitulo,setTempTitulo] = useState(titulo || "")
    let [tempDescripcion,setTempDescripcion] = useState(descripcion || "")
    let [tempPrecio,setTempPrecio] = useState(precio || 0)
    let [tempCategoria,setTempCategoria] = useState(categoria || "")
    let [tempEstado,setTempEstado] = useState(estado || "")
    let [tempImagenes,setTempImagenes] = useState(imagenes || [])
    let [tempMetodoEntrega,setTempMetodoEntrega] = useState(metodoEntrega || [])
    let [tempDisponible,setTempDisponible] = useState(Boolean(disponible))
    let [error,setError] = useState("")
    let [guardando,setGuardando] = useState(false)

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
                className="product-form product-form--modal"
                onSubmit={handleSubmit}
            >
                <div className="product-form__header">
                    <h2 className="product-form__title">Editar producto</h2>

                    <div className="product-form__header-actions">
                        <label
                            className={`product-form__status-pill ${
                                tempDisponible
                                    ? "product-form__status-pill--active"
                                    : "product-form__status-pill--paused"
                            }`}
                        >
                            <input
                                type="checkbox"
                                checked={tempDisponible}
                                onChange={(e) => setTempDisponible(e.target.checked)}
                                hidden
                            />
                            <span>
                                ● {tempDisponible ? "Publicación activa" : "Publicación pausada"}
                            </span>
                        </label>

                        <button
                            type="button"
                            className="product-form__close"
                            onClick={() => setEditando(false)}
                            aria-label="Cerrar ventana"
                        >
                            <RiCloseLine size={20} />
                        </button>
                    </div>
                </div>

                <div className="product-form__grid">
                    <section className="product-form__panel">
                        <div className="product-form__panel-top">
                            <h3 className="product-form__panel-title">Fotografía principal</h3>
                            <span className="product-form__photo-count">
                                {tempImagenes.length} de 5 fotos
                            </span>
                        </div>

                        <div className="product-form__images-slot">
                            <Images imagenes={tempImagenes} setImagenes={setTempImagenes} />
                        </div>
                    </section>

                    <section className="product-form__panel product-form__fields">
                        <div className="product-form__field">
                            <div className="product-form__label-row">
                                <label htmlFor="edit-titulo">
                                    Nombre del producto <span>*</span>
                                </label>
                                <span className="product-form__hint">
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

                        <div className="product-form__row">
                            <div className="product-form__field">
                                <label htmlFor="edit-categoria">
                                    Categoría <span>*</span>
                                </label>
                                <div className="product-form__select-wrap">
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
                                    <div className="product-form__select-arrow">
                                        <RiArrowDownSLine size={15} aria-hidden="true" />
                                    </div>
                                </div>
                            </div>

                            <div className="product-form__field">
                                <label htmlFor="edit-estado">
                                    Estado del artículo <span>*</span>
                                </label>
                                <div className="product-form__select-wrap">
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
                                    <div className="product-form__select-arrow">
                                        <RiArrowDownSLine size={15} aria-hidden="true" />
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="product-form__field product-form__field--half">
                            <label htmlFor="edit-precio">
                                Precio de venta (€) <span>*</span>
                            </label>
                            <div className="product-form__price-wrap">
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

                        <div className="product-form__field">
                            <div className="product-form__label-row">
                                <label htmlFor="edit-descripcion">
                                    Descripción <span>*</span>
                                </label>
                                <span className="product-form__hint">
                                    {tempDescripcion.length} / 600
                                </span>
                            </div>
                            <textarea
                                id="edit-descripcion"
                                rows={4}
                                maxLength={600}
                                placeholder="Describe el estado, medidas o detalles relevantes..."
                                value={tempDescripcion}
                                onChange={(e) => setTempDescripcion(e.target.value)}
                                required
                            />
                        </div>

                        <div className="product-form__row">
                            <label
                                className={`product-form__delivery-card ${
                                    tempMetodoEntrega.includes("Envío a domicilio")
                                        ? "product-form__delivery-card--checked"
                                        : ""
                                }`}
                            >
                                <div className="product-form__delivery-info">
                                    <RiTruckLine
                                        size={20}
                                        className="product-form__delivery-icon"
                                        aria-hidden="true"
                                    />
                                    <span className="product-form__delivery-title">Envío a domicilio</span>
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
                                className={`product-form__delivery-card ${
                                    tempMetodoEntrega.includes("Entrega en persona")
                                        ? "product-form__delivery-card--checked"
                                        : ""
                                }`}
                            >
                                <div className="product-form__delivery-info">
                                    <RiHandHeartLine
                                        size={20}
                                        className="product-form__delivery-icon"
                                        aria-hidden="true"
                                    />
                                    <span className="product-form__delivery-title">Entrega en persona</span>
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

                {error && <p className="product-form__error">{error}</p>}

                <div className="product-form__footer">
                    <p className="product-form__warning">
                        <RiHistoryLine size={16} aria-hidden="true" />
                        <span>Los cambios no guardados se perderán si sales.</span>
                    </p>

                    <div className="product-form__actions">
                        <button
                            type="button"
                            className="btn-secondary"
                            onClick={() => setEditando(false)}
                            disabled={guardando}
                        >
                            Cancelar cambios
                        </button>
                        <button
                            type="submit"
                            className="btn-primary btn--shadow"
                            disabled={guardando}
                        >
                            <RiCheckboxCircleLine size={17} aria-hidden="true" />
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