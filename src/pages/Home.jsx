import { useState,useEffect } from "react"
import { Link,useSearchParams,useLocation,useNavigate } from "react-router-dom"
import { obtenerProductos } from "../services/productosAPIs"
import {
    RiArrowRightLine,
    RiAddCircleLine,
    RiEqualizerLine,
    RiRecycleLine
} from "@remixicon/react"
import Product from "../components/Product"
import Header from "../components/Header"
import Footer from "../components/Footer"

const CATEGORIAS = [
    "Todos los artículos",
    "Moda",
    "Tecnología",
    "Hogar",
    "Deportes",
    "Otros"
]

function Home() {
    let [productos,setProductos] = useState([])
    let [cargando,setCargando] = useState(true)
    let [error,setError] = useState(null)

    const [searchParams,setSearchParams] = useSearchParams()
    const location = useLocation()
    const navigate = useNavigate()

    const categoriaUrl = searchParams.get("categoria")
    const categoriaActiva =
        CATEGORIAS.find(
            (cat) => cat.toLowerCase() === categoriaUrl?.toLowerCase()
        ) || "Todos los artículos"

    const productosFiltrados =
        categoriaActiva === "Todos los artículos"
            ? productos
            : productos.filter(
                (p) => p.categoria?.toLowerCase() === categoriaActiva.toLowerCase()
            )

    useEffect(() => {
        setCargando(true)
        setError(null)

        obtenerProductos()
            .then(productos => setProductos(productos))
            .catch(() => setError("No se pudieron cargar los productos. Inténtalo de nuevo."))
            .finally(() => setCargando(false))
    }, [])

    useEffect(() => {
        if (location.state?.scrollToCatalogo) {
            document.getElementById("catalogo")?.scrollIntoView({ behavior: "smooth" })

            navigate(
                { pathname: location.pathname, search: location.search },
                { replace: true, state: {} }
            )
        }
    }, [location.state, location.pathname, location.search, navigate])

    function handleCategoriaChange(cat) {
        if (cat === "Todos los artículos") {
            setSearchParams({})
        } else {
            setSearchParams({ categoria: cat })
        }
    }

    function borrarProducto(id) {
        setProductos(productos.filter(producto => producto._id != id))
    }

    function actualizarProducto(id, titulo, descripcion, precio, categoria, estado, imagenes, metodoEntrega, disponible) {
        setProductos(productos.map(producto => {
            if (producto._id == id) {
                producto.titulo = titulo
                producto.descripcion = descripcion
                producto.precio = precio
                producto.categoria = categoria
                producto.estado = estado
                producto.imagenes = imagenes
                producto.metodoEntrega = metodoEntrega
                producto.disponible = disponible
            }

            return producto
        }))
    }

    return <>
        <Header />

        <main className="block home-page">
            <div className="home-hero">
                <span className="home-hero__badge">
                    <span className="home-hero__badge-dot" aria-hidden="true" />
                    Economía Circular · Más de {Math.max(10, Math.ceil(productos.length / 10) * 10)} artículos rescatados este mes
                </span>

                <h1 className="home-hero__title">
                    Dale una segunda vida a lo que <span>te apasiona.</span>
                </h1>

                <p className="home-hero__subtitle">
                    Descubre piezas únicas con historia: moda vintage curada, tecnología testeada y decoración con alma. Ahorra cuidando el planeta.
                </p>

                <div className="home-hero__actions">
                    <button
                        type="button"
                        className="btn-primary btn--shadow"
                        onClick={() =>
                            document.getElementById("catalogo")?.scrollIntoView({ behavior: "smooth" })
                        }
                    >
                        <span>Ver catálogo</span>
                        <RiArrowRightLine size={17} aria-hidden="true" />
                    </button>

                    <Link to="/add" className="btn-secondary">
                        <RiAddCircleLine size={17} aria-hidden="true" />
                        <span>Vender artículo</span>
                    </Link>
                </div>

                <div className="home-stats">
                    <div className="home-stats__item">
                        <span className="home-stats__value">-4.8 t</span>
                        <span className="home-stats__label">CO₂ mitigado</span>
                    </div>
                    <div className="home-stats__item">
                        <span className="home-stats__value home-stats__value--primary">100%</span>
                        <span className="home-stats__label">Verificado</span>
                    </div>
                    <div className="home-stats__item">
                        <span className="home-stats__value">48 h</span>
                        <span className="home-stats__label">Envíos verdes</span>
                    </div>
                </div>
            </div>

            <div id="catalogo" className="home-catalog">
                <div className="home-filters">
                    <div className="home-filters__pills" role="tablist" aria-label="Categorías de productos">
                        {CATEGORIAS.map((cat) => (
                            <button
                                key={cat}
                                type="button"
                                className={`home-filters__pill ${
                                    categoriaActiva === cat ? "home-filters__pill--active" : ""
                                }`}
                                onClick={() => handleCategoriaChange(cat)}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>

                    <div className="home-filters__meta">
                        <span>
                            {productosFiltrados.length} {productosFiltrados.length === 1 ? "producto disponible" : "productos disponibles"}
                        </span>
                        <RiEqualizerLine size={15} aria-hidden="true" />
                    </div>
                </div>

                {cargando && <p className="status">Cargando productos...</p>}
                {error && <p className="status status--error">{error}</p>}
                {!cargando && !error && (
                    productosFiltrados.length === 0 ? (
                        <p className="status">
                            No hay productos disponibles en la categoría {categoriaActiva}.
                        </p>
                    ) : (
                        <ul className="product__gallery">
                            {
                                productosFiltrados.map(({_id,titulo,descripcion,precio,categoria,estado,imagenes,metodoEntrega,disponible}) => <Product key={_id}
                                                                    id={_id}
                                                                    titulo={titulo}
                                                                    descripcion={descripcion}
                                                                    precio={precio}
                                                                    categoria={categoria}
                                                                    estado={estado}
                                                                    imagenes={imagenes}
                                                                    metodoEntrega={metodoEntrega}
                                                                    disponible={disponible}
                                                                    borrarProducto={borrarProducto}
                                                                    actualizarProducto={actualizarProducto}
                                                            />)
                            }
                        </ul>
                    )
                )}
            </div>

            <div className="home-cta">
                <div className="home-cta__content">
                    <div className="home-cta__icon" aria-hidden="true">
                        <RiRecycleLine size={24} />
                    </div>
                    <div className="home-cta__text">
                        <h2 className="home-cta__title">
                            ¿Tienes prendas u objetos que ya no usas?
                        </h2>
                        <p className="home-cta__desc">
                            Súbelos en menos de 2 minutos. Gestionamos las etiquetas de envío y la pasarela de pago segura sin comisiones ocultas.
                        </p>
                    </div>
                </div>

                <Link to="/add" className="btn-primary btn--shadow btn--nowrap">
                    Empezar a vender gratis
                </Link>
            </div>
        </main>
        
        <Footer />
    </>
}

export default Home