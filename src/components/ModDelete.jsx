import { useState, useContext } from "react"
import {
    RiAlertFill,
    RiCloseLine,
    RiInformationLine,
    RiDeleteBinLine
} from "@remixicon/react"
import Contexto from "../context/Contexto"
import { borrarProductoAPI } from "../services/productosAPIs"

function ModDelete({ id, titulo, precio, imagenes, estado, borrarProducto, setBorrando }) {
    let { token } = useContext(Contexto)
    let [error,setError] = useState("")
    let [eliminando,setEliminando] = useState(false)

    const codigoPublicacion = id ? id.slice(-5).toUpperCase() : "00000"

    const handleEliminar = () => {
        setError("")
        setEliminando(true)

        borrarProductoAPI(id, token)
            .then(() => {
                borrarProducto(id)
                setBorrando(false)
            })
            .catch((e) => {
                setError(e.message || "Error al eliminar el producto")
                setEliminando(false)
            })
    }

    return (
        <div className="modal-borrar">
            <div className="modal-borrar__card">
                <div className="modal-borrar__header">
                    <div className="modal-borrar__warning-icon">
                        <RiAlertFill size={22} />
                    </div>
                    <button
                        type="button"
                        className="modal-borrar__close"
                        onClick={() => setBorrando(false)}
                        aria-label="Cerrar ventana"
                    >
                        <RiCloseLine size={20} />
                    </button>
                </div>

                <h2 className="modal-borrar__title">
                    ¿Seguro que quieres eliminar este producto?
                </h2>
                <p className="modal-borrar__desc">
                    Esta acción no se puede deshacer. El artículo{" "}
                    <span>“{titulo}”</span> dejará de estar visible en el catálogo
                    público y se cancelarán todas las consultas y ofertas activas asociadas.
                </p>
                <div className="modal-borrar__product">
                    {imagenes?.[0] ? (
                        <img
                            src={imagenes[0]}
                            alt={titulo}
                            className="modal-borrar__product-img"
                        />
                    ) : (
                        <div className="modal-borrar__product-placeholder">Sin foto</div>
                    )}

                    <div className="modal-borrar__product-info">
                        <span className="modal-borrar__product-code">
                            PUBLICACIÓN #RC-{codigoPublicacion}
                        </span>
                        <span className="modal-borrar__product-title">{titulo}</span>
                        <span className="modal-borrar__product-price">{precio} €</span>
                    </div>

                    {estado && (
                        <div className="modal-borrar__product-meta">
                            <span className="modal-borrar__meta-label">Estado</span>
                            <span className="modal-borrar__meta-value">{estado}</span>
                        </div>
                    )}
                </div>

                {error && <p className="modal-borrar__error">{error}</p>}

                <div className="modal-borrar__actions">
                    <button
                        type="button"
                        className="modal-borrar__btn-cancel"
                        onClick={() => setBorrando(false)}
                        disabled={eliminando}
                    >
                        Cancelar
                    </button>
                    <button
                        type="button"
                        className="modal-borrar__btn-delete"
                        onClick={handleEliminar}
                        disabled={eliminando}
                    >
                        <RiDeleteBinLine size={16} />
                        <span>{eliminando ? "Eliminando..." : "Eliminar producto"}</span>
                    </button>
                </div>
            </div>
        </div>
    )
}

export default ModDelete