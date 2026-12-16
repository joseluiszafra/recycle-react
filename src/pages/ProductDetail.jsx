import { useState,useEffect } from "react"
import { Link,useParams } from "react-router-dom"
import {
    RiHome5Line,
    RiArrowRightSLine,
    RiHeartLine,
    RiHeartFill,
    RiLeafLine,
    RiShieldCheckLine,
    RiTruckLine,
    RiHandHeartLine,
    RiShoppingBag3Line,
    RiChat3Line,
    RiLockLine,
    RiImageLine,
    RiArrowLeftLine
} from "@remixicon/react"
import Header from "../components/Header"
import Footer from "../components/Footer"
import { obtenerProducto } from "../services/productosAPIs"

function ProductDetail() {
    const { id } = useParams()
    const [producto, setProducto] = useState(null)
    const [cargando, setCargando] = useState(true)
    const [error, setError] = useState("")
    const [indiceActivo, setIndiceActivo] = useState(0)
    const [favorito, setFavorito] = useState(false)
    const [mensajeEnviado, setMensajeEnviado] = useState(false)

    useEffect(() => {
        setCargando(true)
        setError("")
        setIndiceActivo(0)

        obtenerProducto(id)
            .then((datos) => {
                setProducto(datos)
            })
            .catch((err) => {
                setError(err.message || "No se pudo cargar el producto.")
            })
            .finally(() => {
                setCargando(false)
            })
    }, [id])

    if (cargando) {
        return (
            <>
                <Header />
                <section className="product-detail">
                    <div className="product-detail__state-box">
                        <p>Cargando detalles del producto...</p>
                    </div>
                </section>
                <Footer />
            </>
        )
    }

    if (error || !producto) {
        return (
            <>
                <Header />
                <section className="product-detail">
                    <div className="product-detail__state-box">
                        <h2>Producto no encontrado</h2>
                        <p>{error || "El artículo que buscas no existe o fue eliminado."}</p>
                        <Link to="/" className="product-detail__btn-buy">
                            <RiArrowLeftLine size={18} />
                            <span>Volver al catálogo</span>
                        </Link>
                    </div>
                </section>
                <Footer />
            </>
        )
    }

    const {
        titulo,
        descripcion,
        precio,
        categoria,
        estado,
        imagenes = [],
        metodoEntrega = [],
        disponible
    } = producto

    const imagenPrincipal = imagenes[indiceActivo] || imagenes[0] || ""
    const tieneEnvio = metodoEntrega.includes("Envío a domicilio")
    const tienePersona = metodoEntrega.includes("Entrega en persona")
    const codigoArticulo = id ? id.slice(-5).toUpperCase() : "0000"

    return (
        <>
            <Header />

            <section className="product-detail">
                <div className="product-detail__container">
                    {/* Migas de pan */}
                    <nav className="product-detail__breadcrumb" aria-label="Ruta del producto">
                        <Link to="/" className="product-detail__crumb-link">
                            <RiHome5Line size={15} />
                            <span>Inicio</span>
                        </Link>
                        <RiArrowRightSLine size={15} />
                        <span>{categoria}</span>
                        <RiArrowRightSLine size={15} />
                        <strong>{titulo}</strong>
                    </nav>

                    {/* Grid principal en 2 columnas */}
                    <div className="product-detail__grid">
                        {/* Columna izquierda: Galería + Garantía */}
                        <div className="product-detail__left">
                            <div className="product-detail__main-media">
                                {imagenPrincipal ? (
                                    <img
                                        src={imagenPrincipal}
                                        alt={titulo}
                                        className="product-detail__main-img"
                                    />
                                ) : (
                                    <div className="product-detail__no-img">
                                        <RiImageLine size={44} />
                                        <span>Imagen no disponible</span>
                                    </div>
                                )}

                                {estado && (
                                    <span className="product-detail__state-badge">
                                        <span className="product-detail__state-dot" />
                                        ESTADO: {estado.toUpperCase()}
                                    </span>
                                )}

                                <button
                                    type="button"
                                    className={`product-detail__fav-btn ${
                                        favorito ? "product-detail__fav-btn--active" : ""
                                    }`}
                                    onClick={() => setFavorito(!favorito)}
                                    aria-label="Guardar en favoritos"
                                >
                                    {favorito ? <RiHeartFill size={19} /> : <RiHeartLine size={19} />}
                                </button>

                                <span className="product-detail__eco-tag">
                                    <RiLeafLine size={15} />
                                    <span>Segunda vida circular</span>
                                </span>
                            </div>

                            {imagenes.length > 1 && (
                                <div className="product-detail__thumbs">
                                    {imagenes.map((url, idx) => (
                                        <button
                                            key={idx}
                                            type="button"
                                            className={`product-detail__thumb ${
                                                idx === indiceActivo
                                                    ? "product-detail__thumb--active"
                                                    : ""
                                            }`}
                                            onClick={() => setIndiceActivo(idx)}
                                        >
                                            <img src={url} alt={`Vista ${idx + 1}`} />
                                        </button>
                                    ))}
                                </div>
                            )}

                            <div className="product-detail__guarantee">
                                <div className="product-detail__guarantee-icon">
                                    <RiShieldCheckLine size={24} />
                                </div>
                                <div>
                                    <h4>Protección y Confianza RECYCLE</h4>
                                    <p>
                                        Publicación verificada (#REC-{codigoArticulo}). Incluye
                                        garantía de devolución de 48 horas si el artículo no
                                        coincide con su descripción.
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Columna derecha: Información y compra */}
                        <div className="product-detail__right">
                            <div className="product-detail__meta-row">
                                <span className="product-detail__cat-pill">{categoria}</span>
                                <span
                                    className={`product-detail__avail-pill ${
                                        disponible
                                            ? "product-detail__avail-pill--yes"
                                            : "product-detail__avail-pill--no"
                                    }`}
                                >
                                    {disponible ? "● Disponible" : "● Reservado / No disponible"}
                                </span>
                            </div>

                            <h1 className="product-detail__title">{titulo}</h1>

                            <div className="product-detail__price-row">
                                <span className="product-detail__price">{precio} €</span>
                                <span className="product-detail__saving-pill">
                                    Consumo responsable
                                </span>
                            </div>

                            <div className="product-detail__specs">
                                <div className="product-detail__spec-box">
                                    <span className="product-detail__spec-label">CATEGORÍA</span>
                                    <strong className="product-detail__spec-value">{categoria}</strong>
                                </div>

                                <div className="product-detail__spec-box">
                                    <span className="product-detail__spec-label">ESTADO FÍSICO</span>
                                    <strong className="product-detail__spec-value">{estado}</strong>
                                </div>

                                <div className="product-detail__spec-box">
                                    <span className="product-detail__spec-label">ENVÍO A DOMICILIO</span>
                                    <strong
                                        className={`product-detail__spec-value ${
                                            tieneEnvio ? "product-detail__spec-value--green" : ""
                                        }`}
                                    >
                                        <RiTruckLine size={16} />
                                        {tieneEnvio ? "Disponible 24/48h" : "No disponible"}
                                    </strong>
                                </div>

                                <div className="product-detail__spec-box">
                                    <span className="product-detail__spec-label">ENTREGA EN PERSONA</span>
                                    <strong
                                        className={`product-detail__spec-value ${
                                            tienePersona ? "product-detail__spec-value--green" : ""
                                        }`}
                                    >
                                        <RiHandHeartLine size={16} />
                                        {tienePersona ? "Punto de encuentro" : "No disponible"}
                                    </strong>
                                </div>
                            </div>

                            <div className="product-detail__desc-box">
                                <h3>Descripción del producto</h3>
                                <p>{descripcion}</p>
                            </div>

                            {mensajeEnviado && (
                                <p className="product-detail__notice">
                                    ¡Solicitud enviada! El vendedor recibirá tu interés por este artículo.
                                </p>
                            )}

                            <div className="product-detail__actions">
                                <button
                                    type="button"
                                    className="product-detail__btn-buy"
                                    disabled={!disponible}
                                    onClick={() => setMensajeEnviado(true)}
                                >
                                    <RiShoppingBag3Line size={19} />
                                    <span>
                                        {disponible
                                            ? `Reservar ahora (${precio} €)`
                                            : "No disponible"}
                                    </span>
                                </button>

                                <button
                                    type="button"
                                    className="product-detail__btn-msg"
                                    onClick={() => setMensajeEnviado(true)}
                                >
                                    <RiChat3Line size={19} />
                                    <span>Mensaje</span>
                                </button>
                            </div>

                            <p className="product-detail__security-note">
                                <RiLockLine size={14} />
                                <span>Transacción circular asegurada por RECYCLE Protection</span>
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            <Footer />
        </>
    )
}

export default ProductDetail