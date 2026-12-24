import { useState,useContext } from "react"
import { Link,useNavigate } from "react-router-dom"
import { crearProductoAPI } from "../services/productosAPIs"
import {
    RiArrowLeftLine,
    RiArrowDownSLine,
    RiTruckLine,
    RiHandHeartLine,
    RiHistoryLine,
    RiCheckboxCircleLine,
    RiLockLine
} from "@remixicon/react"
import Header from "../components/Header"
import Images from "../components/Images"
import Footer from "../components/Footer"
import Contexto from "../context/Contexto"

function AddProduct() {
    let { token } = useContext(Contexto)
    let [error,setError] = useState(null)
    let [guardando,setGuardando] = useState(false)

    let [titulo,setTitulo] = useState("")
    let [descripcion,setDescripcion] = useState("")
    let [precio,setPrecio] = useState("")
    let [categoria,setCategoria] = useState("")
    let [estado,setEstado] = useState("")
    let [imagenes,setImagenes] = useState([])
    let [metodoEntrega,setMetodoEntrega] = useState([])
    let [disponible,setDisponible] = useState(true)

    const navigate = useNavigate()

    const handleMetodoEntregaChange = (opcion) => {
        if (metodoEntrega.includes(opcion)) {
            setMetodoEntrega(metodoEntrega.filter((item) => item !== opcion))
        } else {
            setMetodoEntrega([...metodoEntrega, opcion])
        }
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        setError(null)

        if (metodoEntrega.length === 0) {
            setError("Debes seleccionar al menos un método de entrega.")
            return
        }

        setGuardando(true)

        crearProductoAPI(
            {
                titulo,
                descripcion,
                precio: Number(precio),
                categoria,
                estado,
                imagenes,
                metodoEntrega,
                disponible
            },
            token
        )
            .then(() => {
                navigate("/", { replace: true })
            })
            .catch(() => {
                setError("No se pudo crear el producto. Inténtalo de nuevo.")
                setGuardando(false)
            })
    }

    return <>
        <Header />

        <main className="add-product">
            {token ? <>
                <form className="product-form" onSubmit={handleSubmit}>
                    <div className="product-form__header">
                        <div>
                            <Link to="/" className="product-form__back">
                                <RiArrowLeftLine size={16} aria-hidden="true" />
                                <span>Volver al catálogo</span>
                            </Link>

                            <h1 className="product-form__title">Publicar producto</h1>

                            <p className="product-form__subtitle">
                                Completa los detalles para poner tu artículo en circulación.
                            </p>
                        </div>

                        <div className="product-form__header-actions">
                            <label 
                                className={`product-form__status-pill ${
                                    disponible
                                        ? "product-form__status-pill--active" 
                                        : "product-form__status-pill--paused"
                                }`}
                            >
                                <input 
                                    type="checkbox" 
                                    checked={disponible} 
                                    onChange={(e) => setDisponible(e.target.checked)} 
                                    hidden
                                />
                                <span>
                                    ● {disponible ? "Publicación activa" : "Publicación pausada"}
                                </span>
                            </label>
                        </div>
                    </div>

                    <div className="product-form__grid">
                        <div className="product-form__panel">
                            <div className="product-form__panel-top">
                                <h2 className="product-form__panel-title">
                                    Fotografía principal
                                </h2>
                                <span className="product-form__photo-count">
                                    {imagenes.length} de 5 fotos
                                </span>
                            </div>

                            <div className="product-form__images-slot">
                                <Images imagenes={imagenes} setImagenes={setImagenes} />
                            </div>
                        </div>

                        <div className="product-form__panel product-form__fields">
                            <div className="product-form__field">
                                <div className="product-form__label-row">
                                    <label htmlFor="add-titulo">
                                        Nombre del producto <span>*</span>
                                    </label>
                                    <span className="product-form__hint">
                                        {titulo.length} / 70 caracteres
                                    </span>
                                </div>
                                <input
                                    id="add-titulo"
                                    type="text"
                                    maxLength={70}
                                    placeholder="Ej. Cámara Analógica 35mm Vintage"
                                    value={titulo}
                                    onChange={(e) => setTitulo(e.target.value)}
                                    required
                                />
                            </div>

                            <div className="product-form__row">
                                <div className="product-form__field">
                                    <label htmlFor="add-categoria">
                                        Categoría <span>*</span>
                                    </label>
                                    <div className="product-form__select-wrap">
                                        <select
                                            id="add-categoria"
                                            name="categoria"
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
                                        <div className="product-form__select-arrow">
                                            <RiArrowDownSLine size={15} aria-hidden="true" />
                                        </div>
                                    </div>
                                </div>

                                <div className="product-form__field">
                                    <label htmlFor="add-estado">
                                        Estado del artículo <span>*</span>
                                    </label>
                                    <div className="product-form__select-wrap">
                                        <select
                                            id="add-estado"
                                            name="estado"
                                            value={estado}
                                            onChange={(e) => setEstado(e.target.value)}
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
                                <label htmlFor="add-precio">
                                    Precio de venta (€) <span>*</span>
                                </label>
                                <div className="product-form__price-wrap">
                                    <span>€</span>
                                    <input
                                        id="add-precio"
                                        type="number"
                                        min="0"
                                        step="0.01"
                                        placeholder="0"
                                        value={precio}
                                        onChange={(e) => setPrecio(e.target.value)}
                                        required
                                    />
                                </div>
                            </div>

                            <div className="product-form__field">
                                <div className="product-form__label-row">
                                    <label htmlFor="add-descripcion">
                                        Descripción <span>*</span>
                                    </label>
                                    <span className="product-form__hint">
                                        {descripcion.length} / 600
                                    </span>
                                </div>
                                <textarea
                                    id="add-descripcion"
                                    rows={4}
                                    maxLength={600}
                                    placeholder="Describe el estado, medidas o detalles relevantes..."
                                    value={descripcion}
                                    onChange={(e) => setDescripcion(e.target.value)}
                                    required
                                />
                            </div>

                            <div className="product-form__delivery-list">
                                <label
                                    className={`product-form__delivery-card ${
                                        metodoEntrega.includes("Envío a domicilio")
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
                                        <div>
                                            <span className="product-form__delivery-title">Envío a domicilio</span>
                                            <span className="product-form__delivery-detail">
                                                Etiqueta prepagada con seguimiento en tiempo real
                                            </span>
                                        </div>
                                    </div>
                                    <input
                                        type="checkbox"
                                        checked={metodoEntrega.includes("Envío a domicilio")}
                                        onChange={() =>
                                            handleMetodoEntregaChange("Envío a domicilio")
                                        }
                                    />
                                </label>

                                <label
                                    className={`product-form__delivery-card ${
                                        metodoEntrega.includes("Entrega en persona")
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
                                        <div>
                                            <span className="product-form__delivery-title">Entrega en persona</span>
                                            <span className="product-form__delivery-detail">Puntos de encuentro seguros en tu ciudad</span>
                                        </div>
                                    </div>
                                    <input
                                        type="checkbox"
                                        checked={metodoEntrega.includes("Entrega en persona")}
                                        onChange={() =>
                                            handleMetodoEntregaChange("Entrega en persona")
                                        }
                                    />
                                </label>
                            </div>
                        </div>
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
                                onClick={() => navigate("/")}
                                disabled={guardando}
                            >
                                Cancelar
                            </button>
                            <button
                                type="submit"
                                className="btn-primary btn--shadow"
                                disabled={guardando}
                            >
                                <RiCheckboxCircleLine size={17} aria-hidden="true" />
                                <span>
                                    {guardando ? "Publicando..." : "Publicar producto"}
                                </span>
                            </button>
                        </div>
                    </div>
                </form>
            </> : <>
                <div className="add-product__unauth">
                    <div className="add-product__unauth-icon">
                        <RiLockLine size={28} aria-hidden="true" />
                    </div>
                    <h2>Inicia sesión o crea una cuenta para empezar a vender</h2>
                    <p>
                        Necesitas estar identificado para publicar artículos y gestionarlos desde tu inventario personal.
                    </p>
                    <div className="add-product__unauth-actions">
                        <Link to="/login" className="btn-primary btn--shadow">
                            Iniciar sesión
                        </Link>
                        <Link to="/add-user" className="btn-secondary">
                            Crear cuenta
                        </Link>
                    </div>
                </div>
            </>}
        </main>

        <Footer />
    </>
}

export default AddProduct