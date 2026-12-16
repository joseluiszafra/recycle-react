import { useState } from "react"
import { Link, useLocation } from "react-router-dom"
import {
    RiHeartLine,
    RiHeartFill,
    RiEditLine,
    RiDeleteBinLine,
    RiHandHeartLine,
    RiTruckLine,
    RiImageLine
} from "@remixicon/react"
import ModDelete from "./ModDelete"
import ModEdit from "./ModEdit"

function Product({
    id,
    titulo,
    descripcion,
    precio,
    categoria,
    estado,
    imagenes,
    metodoEntrega,
    disponible,
    borrarProducto,
    actualizarProducto
}) {
    let [borrando, setBorrando] = useState(false)
    let [editando, setEditando] = useState(false)
    let [favorito, setFavorito] = useState(false)

    let location = useLocation()
    let misProductos = location.pathname === "/my-products"

    const iconosEntrega = (
        <span className="product__delivery-icons">
            {metodoEntrega?.includes("Entrega en persona") && (
                <RiHandHeartLine size={17} title="Entrega en persona" />
            )}
            {metodoEntrega?.includes("Envío a domicilio") && (
                <RiTruckLine size={17} title="Envío a domicilio" />
            )}
        </span>
    )

    return (
        <>
            <li className="product__container">
                <div className="product__media">
                    {imagenes?.[0] ? (
                        <img
                            src={imagenes[0]}
                            alt={titulo}
                            loading="lazy"
                            className="product__img"
                        />
                    ) : (
                        <div className="product__no-img">
                            <RiImageLine size={32} />
                            <span>Imagen no disponible</span>
                        </div>
                    )}

                    {estado && (
                        <span className="product__badge">{estado}</span>
                    )}

                    <button
                        type="button"
                        className={`product__fav-btn ${favorito ? "product__fav-btn--active" : ""}`}
                        onClick={() => setFavorito(!favorito)}
                        aria-label="Guardar en favoritos"
                    >
                        {favorito ? <RiHeartFill size={18} /> : <RiHeartLine size={18} />}
                    </button>
                </div>

                <div className="product__body">
                    <div className="product__meta">
                        <span className="product__category">{categoria}</span>
                        {iconosEntrega}
                    </div>

                    <h3 className="product__title">{titulo}</h3>

                    <div className="product__bottom">
                        <div className="product__price-box">
                            <span className="product__price-label">Precio</span>
                            <span className="product__price">{precio} €</span>
                        </div>

                        <div className="product__actions">
                            {misProductos && (
                                <>
                                    <button
                                        type="button"
                                        className="product__icon-btn"
                                        onClick={() => setEditando(true)}
                                        aria-label="Editar producto"
                                        title="Editar"
                                    >
                                        <RiEditLine size={16} />
                                    </button>
                                    <button
                                        type="button"
                                        className="product__icon-btn product__icon-btn--danger"
                                        onClick={() => setBorrando(true)}
                                        aria-label="Borrar producto"
                                        title="Borrar"
                                    >
                                        <RiDeleteBinLine size={16} />
                                    </button>
                                </>
                            )}

                            <Link to={`/product/${id}`} className="product__detail-btn">
                                Ver detalle
                            </Link>
                        </div>
                    </div>
                </div>
            </li>

            {editando && (
                <ModEdit
                    id={id}
                    titulo={titulo}
                    descripcion={descripcion}
                    precio={precio}
                    categoria={categoria}
                    estado={estado}
                    imagenes={imagenes}
                    metodoEntrega={metodoEntrega}
                    disponible={disponible}
                    actualizarProducto={actualizarProducto}
                    setEditando={setEditando}
                />
            )}

            {borrando && (
                <ModDelete
                    id={id}
                    titulo={titulo}
                    precio={precio}
                    imagenes={imagenes}
                    estado={estado}
                    borrarProducto={borrarProducto}
                    setBorrando={setBorrando}
                />
            )}
        </>
    )
}

export default Product