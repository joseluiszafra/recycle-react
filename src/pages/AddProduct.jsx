import { useState, useContext } from "react"
import { Link,useNavigate } from "react-router-dom"
import Header from "../components/Header"
import Images from "../components/Images"
import Footer from "../components/Footer"
import Contexto from "../context/Contexto"
import { crearProductoAPI } from "../services/productosAPIs"
import {
    RiArrowLeftLongLine,
    RiRecycleLine,
    RiUpload2Line,
    RiShieldCheckLine,
    RiTruckLine,
    RiCashLine,
} from "@remixicon/react"


function AddProduct() {

    let { token } = useContext(Contexto)
    let [error, setError] = useState(null)
    let [productos, setProductos] = useState([])
    let [titulo, setTitulo] = useState("")
    let [descripcion, setDescripcion] = useState("")
    let [precio, setPrecio] = useState("")
    let [categoria, setCategoria] = useState("")
    let [estado, setEstado] = useState("")
    let [imagenes, setImagenes] = useState([])
    let [metodoEntrega, setMetodoEntrega] = useState([])
    let [disponible, setDisponible] = useState(false)

    const navigate = useNavigate()

    function crearProducto(objProducto) {
        setProductos([...productos, objProducto])
    }

    const handleMetodoEntregaChange = (opcion) => {
        if (metodoEntrega.includes(opcion)) {
            // Si ya estaba marcada, la quitamos
            setMetodoEntrega(metodoEntrega.filter((item) => item !== opcion));
        } else {
            // Si no estaba marcada, la agregamos
            setMetodoEntrega([...metodoEntrega, opcion]);
        }
    };
    return <>
        <Header />
        <main className="add-product">
            {token ? (
                <div className="add-product__wrapper">
                    <div className="add-product__topbar">
                        <Link to="/" className="add-product__back">
                            <RiArrowLeftLongLine size={18}/>Volver al catálogo
                        </Link>
                        <span className="add-product__seller-badge">
                            <span className="add-product__seller-dot"></span>
                            MODO VENDEDOR ACTIVO
                        </span>
                    </div>

                    {/* Cabecera centrada */}
                    <header className="add-product__hero">
                        <span className="add-product__eco-pill">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                                <path d="M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
                                <path d="M3 3v5h5" />
                                <path d="M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16" />
                                <path d="M16 16h5v5" />
                            </svg>
                            Economía Circular &amp; Impacto Positivo
                        </span>
                        <h1 className="add-product__title">Publicar un nuevo producto</h1>
                        <p className="add-product__subtitle">
                            Completa los detalles para poner tu artículo en circulación y reducir la huella de carbono juntos.
                        </p>
                    </header>

                    {/* Tarjeta del formulario */}
                    <form
                        className="from__product form__add add-product__card"
                        onSubmit={(e) => {
                            e.preventDefault();

                            return crearProductoAPI(
                                { titulo, descripcion, precio, categoria, estado, imagenes, metodoEntrega, disponible },
                                token
                            )
                                .then((respuesta) => {
                                    crearProducto({
                                        _id: respuesta.id,
                                        titulo,
                                        descripcion,
                                        precio,
                                        categoria,
                                        estado,
                                        imagenes,
                                        metodoEntrega,
                                        disponible,
                                    });
                                    navigate("/", { replace: true });
                                })
                                .catch(() => setError("No se pudo crear el producto. Inténtalo de nuevo."));
                        }}
                    >
                        {/* Fotografías */}
                        <div className="add-product__field">
                            <div className="add-product__label-row">
                                <label className="add-product__label">
                                    Fotografías del artículo <span className="add-product__required">*</span>
                                </label>
                                <span className="add-product__meta">Máx. 5 fotos (JPG, PNG o WEBP)</span>
                            </div>
                            <div className="add-product__images-box">
                                <Images imagenes={imagenes} setImagenes={setImagenes} />
                            </div>
                        </div>

                        {/* Fila 1: Nombre y Categoría */}
                        <div className="add-product__row">
                            <div className="add-product__field">
                                <label htmlFor="titulo" className="add-product__label">
                                    Nombre del producto <span className="add-product__required">*</span>
                                </label>
                                <input
                                    id="titulo"
                                    type="text"
                                    className="add-product__input"
                                    placeholder="Ej. Chaqueta Denim Vintage 90s"
                                    value={titulo}
                                    onChange={(e) => setTitulo(e.target.value)}
                                    required
                                />
                                <span className="add-product__helper">
                                    Sé descriptivo: incluye prenda, corte y estilo.
                                </span>
                            </div>

                            <div className="add-product__field">
                                <label htmlFor="categoria" className="add-product__label">
                                    Categoría <span className="add-product__required">*</span>
                                </label>
                                <div className="add-product__select-wrap">
                                    <select
                                        name="categoria"
                                        id="categoria"
                                        className="add-product__select"
                                        value={categoria}
                                        onChange={(e) => setCategoria(e.target.value)}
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
                                </div>
                                <span className="add-product__helper">
                                    Ayuda a clasificar tu producto en búsquedas.
                                </span>
                            </div>
                        </div>

                        {/* Fila 2: Precio y Estado */}
                        <div className="add-product__row">
                            <div className="add-product__field">
                                <label htmlFor="precio" className="add-product__label">
                                    Precio de venta <span className="add-product__required">*</span>
                                </label>
                                <div className="add-product__price-wrap">
                                    <span className="add-product__currency">€</span>
                                    <input
                                        id="precio"
                                        type="number"
                                        step="0.01"
                                        min="0"
                                        className="add-product__input add-product__input--price"
                                        placeholder="0.00"
                                        value={precio}
                                        onChange={(e) => setPrecio(Number(e.target.value))}
                                        required
                                    />
                                </div>
                                <span className="add-product__helper add-product__helper--eco">
                                    ♻ Recibirás neto aprox: <strong>€{(Number(precio) || 0).toFixed(2)}</strong>
                                </span>
                            </div>

                            <div className="add-product__field">
                                <label className="add-product__label">
                                    Estado del artículo <span className="add-product__required">*</span>
                                </label>
                                <div className="add-product__state-pills" role="group" aria-label="Estado del artículo">
                                    {["Nuevo", "Como nuevo", "Buen estado", "Aceptable"].map((opcion) => (
                                        <button
                                            key={opcion}
                                            type="button"
                                            className={`add-product__state-pill ${estado === opcion ? "add-product__state-pill--active" : ""
                                                }`}
                                            onClick={() => setEstado(opcion)}
                                        >
                                            {opcion}
                                        </button>
                                    ))}
                                </div>
                                <span className="add-product__helper">
                                    La honestidad genera compradores fieles y valoraciones de 5 estrellas.
                                </span>
                            </div>
                        </div>

                        {/* Descripción */}
                        <div className="add-product__field">
                            <div className="add-product__label-row">
                                <label htmlFor="descripcion" className="add-product__label">
                                    Descripción detallada <span className="add-product__required">*</span>
                                </label>
                                <span className="add-product__meta">{descripcion.length} / 600</span>
                            </div>
                            <textarea
                                id="descripcion"
                                className="add-product__textarea"
                                placeholder="Describe el estado de uso, medidas exactas, color real bajo luz natural, origen o marca del producto..."
                                maxLength={600}
                                value={descripcion}
                                onChange={(e) => setDescripcion(e.target.value)}
                                required
                            />
                            <span className="add-product__helper">
                                Ej: Talla M, 100% algodón orgánico, sin roturas ni manchas, botones originales impecables.
                            </span>
                        </div>

                        {/* Métodos de entrega y Disponibilidad */}
                        <div className="add-product__row add-product__row--extras">
                            <div className="add-product__field">
                                <p className="add-product__label">
                                    Métodos de entrega <span className="add-product__required">*</span>
                                </p>
                                <div className="add-product__checks">
                                    <label
                                        className={`add-product__check-pill ${metodoEntrega.includes("Envío a domicilio")
                                                ? "add-product__check-pill--active"
                                                : ""
                                            }`}
                                    >
                                        <input
                                            type="checkbox"
                                            checked={metodoEntrega.includes("Envío a domicilio")}
                                            onChange={() => handleMetodoEntregaChange("Envío a domicilio")}
                                        />
                                        Envío a domicilio
                                    </label>

                                    <label
                                        className={`add-product__check-pill ${metodoEntrega.includes("Entrega en persona")
                                                ? "add-product__check-pill--active"
                                                : ""
                                            }`}
                                    >
                                        <input
                                            type="checkbox"
                                            checked={metodoEntrega.includes("Entrega en persona")}
                                            onChange={() => handleMetodoEntregaChange("Entrega en persona")}
                                        />
                                        Entrega en persona
                                    </label>
                                </div>
                            </div>

                            <div className="add-product__field">
                                <p className="add-product__label">Visibilidad</p>
                                <label
                                    className={`add-product__check-pill ${disponible ? "add-product__check-pill--active" : ""
                                        }`}
                                >
                                    <input
                                        type="checkbox"
                                        checked={disponible}
                                        onChange={(e) => setDisponible(e.target.checked)}
                                    />
                                    ¿Está disponible para venta inmediata?
                                </label>
                            </div>
                        </div>

                        {error && <p className="error add-product__error">{error}</p>}

                        {/* Botones finales */}
                        <div className="add-product__actions">
                            <button
                                type="button"
                                className="add-product__btn-cancel"
                                onClick={() => navigate("/")}
                            >
                                Cancelar
                            </button>
                            <button type="submit" className="add-product__btn-submit">
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
                                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                                    <polyline points="17 8 12 3 7 8" />
                                    <line x1="12" y1="3" x2="12" y2="15" />
                                </svg>
                                Guardar producto
                            </button>
                        </div>
                    </form>

                    {/* Garantías inferiores */}
                    <div className="add-product__trust-bar">
                        <span className="add-product__trust-item">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                                <polyline points="9 12 11 14 15 10" />
                            </svg>
                            Protección integral al vendedor
                        </span>
                        <span className="add-product__trust-item">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                                <rect x="1" y="3" width="15" height="13" rx="2" />
                                <polygon points="16 8 20 8 23 11 23 16 16 16 16 8" />
                                <circle cx="5.5" cy="18.5" r="2.5" />
                                <circle cx="18.5" cy="18.5" r="2.5" />
                            </svg>
                            Etiquetas de envío prepagadas
                        </span>
                        <span className="add-product__trust-item">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                                <rect x="2" y="6" width="20" height="12" rx="2" />
                                <circle cx="12" cy="12" r="2" />
                            </svg>
                            Cobros rápidos y directos
                        </span>
                    </div>
                </div>
            ) : (
                <div className="add-product__unauth">
                    <h2>Inicia sesión o crea una cuenta para empezar a vender</h2>
                    <Link to="/login" className="add-product__btn-submit">
                        Iniciar sesión
                    </Link>
                </div>
            )}
        </main>
        <Footer />
    </>
}

export default AddProduct